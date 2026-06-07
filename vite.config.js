import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,       // listen on all interfaces (IPv4 + IPv6) so localhost resolves reliably
    port: 5173,
    strictPort: false,
  },
})
