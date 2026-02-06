import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  // 🔴 REQUIRED for GitHub Pages
  base: '/deuz-co-cinematic/',

  build: {
    outDir: 'dist',
    emptyOutDir: true
  },

  // ✅ Only used in local development
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
});
