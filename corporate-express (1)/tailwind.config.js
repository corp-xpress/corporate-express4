/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#001f3f',
        teal: '#008080',
        gray: '#6b7280',
        white: '#ffffff'
      },
    },
  },
  plugins: [],
}
