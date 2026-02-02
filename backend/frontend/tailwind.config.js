/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cosmic: {
          dark: '#0F0F23',
          darker: '#0a0a18',
        },
        neon: {
          orange: '#FFB84D',
          green: '#7ED957',
          pink: '#FF6EC7',
          purple: '#9D7FF5',
          cyan: '#6DD5ED',
          lime: '#68D391',
        }
      },
      fontFamily: {
        heading: ['Space Grotesk', 'Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { 
            boxShadow: '0 0 10px var(--glow-color), 0 0 20px var(--glow-color)' 
          },
          '50%': { 
            boxShadow: '0 0 20px var(--glow-color), 0 0 40px var(--glow-color)' 
          },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
