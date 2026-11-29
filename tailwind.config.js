/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 50:'#eef2fb',100:'#d6e0f5',200:'#aebfe9',300:'#7e96d8',400:'#5470c4',500:'#364fa8',600:'#263a82',700:'#1b2c66',800:'#14224d',900:'#0e1736',950:'#080d1f' },
        charcoal: { 50:'#f6f6f7',100:'#e6e7e9',200:'#cdced2',300:'#a9abb1',400:'#84878f',500:'#64676e',600:'#4d5057',700:'#3d4046',800:'#26282c',900:'#191b1e',950:'#0c0d0f' },
        accent: { 50:'#eff8ff',100:'#daeeff',200:'#bce0ff',300:'#8ccbff',400:'#54adff',500:'#2b8bff',600:'#1569f0',700:'#1154d6',800:'#1546ab',900:'#173e88',950:'#0f2854' },
        success: { 50:'#effdf3',100:'#d8face',200:'#b3f4a1',300:'#7ee96d',400:'#43d24a',500:'#1ab738',600:'#10992c',700:'#127a29',800:'#146024',900:'#134f21' },
        warning: { 50:'#fffbeb',100:'#fef0c7',200:'#fde08a',300:'#fac953',400:'#f7ad2b',500:'#ec8a17',600:'#c2680f',700:'#9b4d11',800:'#7d3c12',900:'#663012' },
        error: { 50:'#fef2f2',100:'#fde3e3',200:'#fccecd',300:'#fbadaa',400:'#f47b76',500:'#e54b46',600:'#cf2e2a',700:'#ac2320',800:'#8e1f1d',900:'#771d1d' },
      },
      fontFamily: {
        sans: ['Inter','ui-sans-serif','system-ui','sans-serif'],
        display: ['Space Grotesk','Inter','sans-serif'],
        mono: ['JetBrains Mono','ui-monospace','monospace'],
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(14,23,54,0.06), 0 1px 2px rgba(14,23,54,0.04)',
        'card': '0 6px 24px rgba(14,23,54,0.08)',
        'glow': '0 0 32px rgba(43,139,255,0.35)',
      },
      borderRadius: { 'xl':'1rem','2xl':'1.25rem','3xl':'1.75rem' },
      maxWidth: { 'content':'1200px' },
      keyframes: {
        'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(12px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'float': { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        'pulse-soft': { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.6' } },
        'shimmer': { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        'fade-in':'fade-in 0.5s ease both',
        'fade-up':'fade-up 0.6s ease both',
        'float':'float 4s ease-in-out infinite',
        'pulse-soft':'pulse-soft 2.4s ease-in-out infinite',
        'shimmer':'shimmer 1.6s linear infinite',
        'spin-slow':'spin-slow 1.2s linear infinite',
      },
    },
  },
  plugins: [],
};
