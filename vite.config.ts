import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  publicDir: 'public',
  server: {
    port: 3000,
    open: true,
    proxy: {
      // TODO: enumerate the lambdas and proxy to each of them
      '/api': {
        target: 'http://localhost:5000'
        /* `secure: false` if using self-signed certs locally */
      }
    }
  }
});
