/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        retro: {
          orange: '#F47721',
          'dark-orange': '#C94D12',
          cream: '#FFF2DA',
          'cream-light': '#FFF8ED',
          'cream-dark': '#F5E4C4',
          black: '#17130F',
          yellow: '#FFD84A',
          blue: '#2857F5',
          red: '#E83232',
          paper: '#FFF2DA',
        },
        // Backwards compatibility mappings for smooth transition
        canvas: {
          50: '#FFF8ED',
          100: '#FFF2DA',
          200: '#F5E4C4',
          300: '#E6D0AC',
        },
        ink: {
          950: '#17130F',
          900: '#17130F',
          800: '#2A231C',
          700: '#3D332A',
          600: '#524538',
          500: '#6B5A4B',
          400: '#8A7663',
          300: '#B39E88',
          200: '#DEC9B1',
          100: '#F0E2D1',
        },
        accent: {
          blue: '#2857F5',
          'blue-hover': '#1E40AF',
          emerald: '#10B981',
          amber: '#F47721',
          indigo: '#2857F5',
        },
        space: {
          950: '#FFF2DA',
          900: '#F5E4C4',
          850: '#E6D0AC',
          800: '#17130F',
        },
        cyber: {
          cyan: '#2857F5',
          emerald: '#10B981',
          indigo: '#C94D12',
          amber: '#F47721',
        }
      },
      fontFamily: {
        display: ['"Archivo Black"', '"Space Grotesk"', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Space Mono"', 'monospace'],
      },
      boxShadow: {
        'retro': '4px 4px 0px #17130F',
        'retro-sm': '2px 2px 0px #17130F',
        'retro-lg': '6px 6px 0px #17130F',
        'retro-xl': '8px 8px 0px #17130F',
        'retro-orange': '4px 4px 0px #C94D12',
        'retro-yellow': '4px 4px 0px #F47721',
        'card': '4px 4px 0px #17130F',
        'card-hover': '6px 6px 0px #17130F',
        'subtle': '2px 2px 0px #17130F',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'bounce-subtle': 'bounce 2s infinite',
      }
    },
  },
  plugins: [],
}
