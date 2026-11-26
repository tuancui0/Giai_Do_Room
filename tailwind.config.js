/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07080a',
        coal: '#121417',
        ash: '#1c1f24',
        smoke: '#2a2e35',
        bone: '#d9dde3',
        frost: '#eef2f7',
        dim: '#7c838d',
        blood: '#7a1016',
        ember: '#a3161e',
      },
      fontFamily: {
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'Consolas', 'monospace'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
