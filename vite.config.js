import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // Don't wipe the dist folder before building
    // (prevents .DS_Store permission errors on macOS)
    emptyOutDir: false,
  },
})
