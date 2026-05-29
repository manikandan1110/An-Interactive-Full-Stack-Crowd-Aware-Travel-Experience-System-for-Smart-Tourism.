import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true, // Do not change port automatically
    host: true, // Fix localhost connection refused issues
  },
  preview: {
    port: 4173,
    strictPort: true,
    host: true,
  }
})
