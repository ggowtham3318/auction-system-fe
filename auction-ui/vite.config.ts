import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    global: 'globalThis',
  },
  server: {
    proxy: {
      // REST API endpoints
      '/auctions': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/players': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/teams': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/bids': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      // WebSocket endpoint (SockJS + STOMP)
      '/ws': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        ws: true,
      },
    },
  },
  optimizeDeps: {
    rolldownOptions: {
    },
  },
})
