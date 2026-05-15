/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'gaming-green': {
          primary: '#39FF14',
          secondary: '#32CD32',
          dark: '#228B22',
        },
      },
      fontFamily: {
        sans: ['Segoe UI', 'SF Pro Display', 'system-ui', 'sans-serif'],
        condensed: ['Segoe UI Condensed', 'Roboto Condensed', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
