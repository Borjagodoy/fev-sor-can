/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'black-fever': '#12222E',
        mint: '#35EFC3',
        sky: '#52C5E8',
        sand: '#F9B132',
        coral: '#FC5E5E',
        prince: '#7E2AD8',
        charcoal: '#364550',
        'cool-gray': '#A9AFB4',
        'light-gray': '#CCCCCC',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
