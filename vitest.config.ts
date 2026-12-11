import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Tests of the app (platform file: restored before every build — do not edit).
// They live in testes/, outside src/, so the production build never type-checks or bundles them.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['testes/**/*.test.{ts,tsx,js,jsx}'],
    setupFiles: ['./vitest.setup.ts'],
    testTimeout: 10000,
    css: false,
  },
})
