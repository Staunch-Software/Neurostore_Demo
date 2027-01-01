import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Date of the build (shown as "prices refreshed" on the price list page)
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)) },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',  // Flask backend — local dev
        changeOrigin: true,
      }
    }
  },
  build: {
    outDir: 'dist'
  }
})