import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is published on GitHub Pages in the /goit-taskpro-frontend/ folder
export default defineConfig({
  base: '/goit-taskpro-frontend/',
  plugins: [react()],
});
