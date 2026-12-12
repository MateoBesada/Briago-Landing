import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2020',
    sourcemap: false,
    rollupOptions: {
      output: {
        // React y el router casi nunca cambian: en su propio archivo el navegador los guarda en caché
        // y no los vuelve a bajar cuando se actualiza el código de la tienda.
        manualChunks: { react: ['react', 'react-dom', 'react-dom/client', 'react-router-dom'] },
      },
    },
  },
  server: {
    allowedHosts: true,

    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
