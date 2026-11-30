import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  envPrefix: ['VITE_', 'RSVP_'],
  // Automatically adapt base path: '/' for Vercel and local dev, '/e-invitaion/' for GitHub Pages
  base: process.env.BASE_URL ?? (process.env.VERCEL ? '/' : (process.env.GITHUB_ACTIONS ? '/e-invitaion/' : '/')),
  build: {
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-animation': ['gsap', 'lenis', 'framer-motion'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
})
