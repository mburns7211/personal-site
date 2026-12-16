import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Keep CRA's output folder so the deploy script and .gitignore stay the same.
    outDir: 'build',
  },
});
