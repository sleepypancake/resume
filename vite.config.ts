import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from https://sleepypancake.github.io/resume/
export default defineConfig({
  base: '/resume/',
  plugins: [react()],
  // Keep the existing REACT_APP_* variables in .env.production working.
  envPrefix: ['VITE_', 'REACT_APP_'],
  build: { outDir: 'build' },
});
