// Unified PostCSS configuration for both Tailwind CSS and Panda CSS
// This allows both styling approaches to work in the same Next.js project
module.exports = {
  plugins: {
    // Tailwind CSS v4 PostCSS plugin (used by CSS Modules approach)
    '@tailwindcss/postcss': {},
    // Panda CSS PostCSS plugin (used by Panda CSS approach)
    '@pandacss/dev/postcss': {},
  },
};