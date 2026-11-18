import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Локальный бэкенд (detsad_b). Публичный API «Лимпопо» живёт на /limpopo/public/*
const PROXY_TARGET = 'http://localhost:8080';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001,
    open: true,
    proxy: {
      '/limpopo': PROXY_TARGET,
    },
  },
  build: {
    outDir: 'build',
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-mui': ['@mui/material', '@mui/icons-material'],
          'vendor-motion': ['framer-motion'],
        },
      },
    },
  },
});
