import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],

  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,

    allowedHosts: [
      'talkiebie.nextgenwilliam.tech'
    ],

    hmr: {
      protocol: 'wss',
      host: 'talkiebie.nextgenwilliam.tech',
      clientPort: 443
    },

    // Useful when the project files are mounted through Docker
    watch: {
      usePolling: true,
	   interval: 100
    }
  }
})