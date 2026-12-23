import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' ensures the static build works on any GitHub Pages subpath (e.g. https://<user>.github.io/<repo>/)
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          icons: ['lucide-react']
        }
      }
    }
  }
});
