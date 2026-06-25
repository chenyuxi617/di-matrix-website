import { defineConfig, Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

function htmlEntryPlugin(): Plugin {
  return {
    name: 'html-entry-v4',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url && !req.url.startsWith('/@') && !req.url.startsWith('/src/') && !req.url.includes('.')) {
          req.url = '/index-v4.html'
        } else if (req.url === '/' || req.url === '/index.html') {
          req.url = '/index-v4.html'
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), htmlEntryPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  root: '.',
  server: {
    port: 5176,
  },
  build: {
    outDir: 'dist-v4',
    rollupOptions: {
      input: path.resolve(__dirname, 'index-v4.html'),
    },
  },
})
