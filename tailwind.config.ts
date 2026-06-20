import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        display: ['var(--font-display)', 'serif'],
      },
      colors: {
        primary: '#457F55',
        secondary: '#A0B89D',
        accent: '#F8CE4A',
        orange: '#E9765B',
        'orange-soft': '#FF8C62',
        text: '#ffffff',
        white: '#FFFFFF',
        cream: '#EAE6DE',
      },
      animation: {
        'blob': 'blob 8s infinite',
        'fade-in': 'fadeIn 0.5s ease-in',
        'scroll-bar': 'scrollBar 2s linear infinite',
      },
      keyframes: {
        blob: {
          '0%': {
            transform: 'translate(0px, 0px) scale(1)',
          },
          '33%': {
            transform: 'translate(30px, -50px) scale(1.1)',
          },
          '66%': {
            transform: 'translate(-20px, 20px) scale(0.9)',
          },
          '100%': {
            transform: 'translate(0px, 0px) scale(1)',
          },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scrollBar: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      backgroundSize: {
        'gradient-xl': '200% 200%',
      },
    },
  },
  plugins: [],
}
export default config
