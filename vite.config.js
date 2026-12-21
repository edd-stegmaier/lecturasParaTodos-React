import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    environmentOptions: {
      jsdom: { url: 'http://localhost:5173/' },
    },
    setupFiles: ['./src/__tests__/setup.js'],
    coverage: {
      provider: 'v8',
      include: [
        'src/App.jsx',
        'src/api/**/*.{js,jsx}',
        'src/components/**/*.{js,jsx}',
        'src/pages/**/*.{js,jsx}',
        'src/controller/**/*.{js,jsx}',
        'src/graphql/**/*.{js,jsx}',
      ],
      exclude: [
        'src/**/__tests__/**',
        'src/mocks/**',
        'src/main.jsx',
        'src/graphql/client.js',
        'src/graphql/endpoint.js',
      ],
      reporter: ['text', 'html'],
      thresholds: {
        statements: 90,
        branches: 90,
        functions: 90,
        lines: 90,
      },
    },
  },
})
