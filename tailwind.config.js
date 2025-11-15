/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0b0f17',
        card: '#121826',
        accent: {
          500: '#6d6cff',
          600: '#5b59ff',
          700: '#4a47e6',
        },
      },
      boxShadow: {
        glow: '0 0 40px rgba(109,108,255,0.25)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Helvetica', 'Arial'],
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
}

