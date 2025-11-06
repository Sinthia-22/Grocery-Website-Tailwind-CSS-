/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: '#16a34a',
        'dark-gray': '#130f40',
        'light-gray': '#666'
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif']
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        }
      },
      animation: {
        fadeInUp: 'fadeInUp 700ms ease-out both',
        float: 'float 3s ease-in-out infinite',
      }
    }
  },
  plugins: [],
};
