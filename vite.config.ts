import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // simula navegador
    globals: true, // permite usar describe, it, expect sem importar
    setupFiles: './src/test/setup.ts'
  },
  base: '/severance-calculator-web/'
})
