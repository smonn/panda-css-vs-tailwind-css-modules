import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  // Whether to use css reset
  preflight: true,

  // Where to look for your css declarations
  include: ["./src/app/panda-css/**/*.{js,jsx,ts,tsx}"],

  // Files to exclude
  exclude: [],

  // The default preset with design tokens and utilities
  presets: ["@pandacss/preset-panda"],

  // Theme configuration
  theme: {
    extend: {
      // Override Panda colors to match Tailwind CSS palette exactly
      tokens: {
        colors: {
          // Tailwind-compatible blues
          'blue.600': { value: '#2563eb' },
          'blue.700': { value: '#1d4ed8' },
          'blue.500': { value: '#3b82f6' },
          // Tailwind-compatible grays  
          'gray.100': { value: '#f3f4f6' },
          'gray.200': { value: '#e5e7eb' },
          'gray.300': { value: '#d1d5db' },
          'gray.600': { value: '#4b5563' },
          'gray.700': { value: '#374151' },
          'gray.800': { value: '#1f2937' },
          'gray.900': { value: '#111827' },
          // Tailwind-compatible greens
          'green.600': { value: '#16a34a' },
          // Tailwind-compatible reds
          'red.600': { value: '#dc2626' },
          'red.700': { value: '#b91c1c' },
        },
        fontSizes: {
          // Tailwind-compatible font sizes
          'sm': { value: '0.875rem' },      // 14px
          'base': { value: '1rem' },        // 16px  
          'lg': { value: '1.125rem' },      // 18px
          'xl': { value: '1.25rem' },       // 20px
          '2xl': { value: '1.5rem' },       // 24px
        },
        lineHeights: {
          // Tailwind-compatible line heights
          'none': { value: '1' },
          'tight': { value: '1.25' },
          'snug': { value: '1.375' },
          'normal': { value: '1.5' },
          'relaxed': { value: '1.625' },
          'loose': { value: '2' },
          '3': { value: '.75rem' },
          '4': { value: '1rem' },
          '5': { value: '1.25rem' },
          '6': { value: '1.5rem' },
          '7': { value: '1.75rem' },
          '8': { value: '2rem' },
          '9': { value: '2.25rem' },
          '10': { value: '2.5rem' },
        }
      },
      // Semantic tokens for dark mode support
      semanticTokens: {
        colors: {
          // Card background
          'card.bg': {
            value: { base: 'white', _osDark: '{colors.gray.800}' }
          },
          // Card border
          'card.border': {
            value: { base: '{colors.gray.200}', _osDark: '{colors.gray.700}' }
          },
          'card.border.outlined': {
            value: { base: '{colors.gray.300}', _osDark: '{colors.gray.600}' }
          },
          'card.border.elevated': {
            value: { base: '{colors.gray.100}', _osDark: '{colors.gray.600}' }
          },
          // Text colors
          'card.title': {
            value: { base: '{colors.gray.900}', _osDark: '{colors.gray.100}' }
          }
        }
      }
    },
  },

  // The output directory for your css system
  outdir: "src/styled-system",
});
