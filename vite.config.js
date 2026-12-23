import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: { outDir: 'dist' },
  // Con `npm run dev:api` (wrangler en :8788) el panel y la API funcionan en desarrollo.
  server: { proxy: { '/api': 'http://localhost:8788', '/media': 'http://localhost:8788' } },
})
