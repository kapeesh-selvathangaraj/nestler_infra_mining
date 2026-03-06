import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
    allowedHosts: ['proud-oranges-lie.loca.lt']
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})
