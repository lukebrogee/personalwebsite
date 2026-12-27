import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Served from the root of the custom domain https://lukebrogee.com/.
  // Without the custom domain it would be '/personalwebsite/' (the repo name).
  base: '/',
});
