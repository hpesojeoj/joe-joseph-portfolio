import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// The design kit lives in public/assets and is loaded as plain files (index.html),
// so Vite's own bundles go to /app to keep the two apart.
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    assetsDir: 'app',
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        notFound: resolve(import.meta.dirname, '404.html'),
      },
    },
  },
})
