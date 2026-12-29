import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: '/' is configured for a GitHub Pages user site (https://giovannys.github.io)
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
