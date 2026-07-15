import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  plugins: [react()],

  define: {
    'process.env.NODE_ENV': JSON.stringify(
      mode === 'production' ? 'production' : 'development',
    ),
  },

  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },

  test: {
    environment: 'jsdom',
    setupFiles: './src/testSetup.ts',
  },
}));
