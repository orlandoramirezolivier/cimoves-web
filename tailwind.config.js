/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Roboto', '-apple-system', 'BlinkMacSystemFont', 'Arial', 'sans-serif'],
        mono: ['"Roboto Mono"', 'monospace'],
      },
      colors: {
        cm: {
          purple:       '#8C52FF',
          'purple-hover': '#7A40F0',
          'purple-press': '#6A33D9',
          'purple-soft': '#E8DCFF',
          'purple-haze': '#F3ECFF',
          'purple-mist': '#EBE0FF',
          white:        '#FFFFFF',
          black:        '#000000',
          bg:           '#F5F5F7',
          divider:      '#E5E5EA',
          mute:         '#86868B',
          soft:         '#1D1D1F',
          ink:          '#2B2644',
          success:      '#30C168',
          warning:      '#FF9F0A',
          danger:       '#FF453A',
        },
      },
      borderRadius: {
        'cm-xs':   '8px',
        'cm-sm':   '12px',
        'cm-md':   '18px',
        'cm-lg':   '24px',
        'cm-xl':   '32px',
        'cm-pill': '999px',
      },
      boxShadow: {
        'cm-glow': '0 8px 24px rgba(140,82,255,.30), 0 2px 6px rgba(140,82,255,.16)',
        'cm-card': '0 4px 24px rgba(0,0,0,.06)',
      },
    },
  },
  plugins: [],
}
