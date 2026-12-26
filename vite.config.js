import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative addresses, so the same build works at the top of a domain or in a folder on GitHub Pages.
  base: './',
  plugins: [react()],
})
