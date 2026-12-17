import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' 保证打包后可通过 file:// 协议被 Electron 正确加载
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    host: '127.0.0.1'
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 900
  }
})
