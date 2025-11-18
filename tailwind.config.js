/**
 * Tailwind config (minimal) — adds .bg-linear-to-br utility
 */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx,md}',
  ],
  // Prevent Tailwind from purging dynamic color utilities like from-[#...] etc.
  safelist: [
    { pattern: /from-\[.*\]/ },
    { pattern: /via-\[.*\]/ },
    { pattern: /to-\[.*\]/ },
  ],
  theme: {
    extend: {},
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.bg-linear-to-br': {
          'background-image': 'linear-gradient(to bottom right, var(--tw-gradient-stops))',
        },
      })
    }
  ],
}
