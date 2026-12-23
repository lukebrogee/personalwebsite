import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Served from https://lukebrogee.github.io/personalwebsite/ (the repo name).
  // If the repo is renamed or a custom domain is added, change this to match ('/' for a domain root).
  base: '/personalwebsite/',
});
