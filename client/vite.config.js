import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In development the API runs on port 5000. Proxying /api keeps the browser on a single
// origin, the same as production on Vercel, so no CORS configuration is needed anywhere.
// assetsInlineLimit 0: the production CSP only allows fonts from 'self', so fonts must be
// emitted as files and never inlined as data: URIs.
export default defineConfig({
  plugins: [react()],
  build: { assetsInlineLimit: 0 },
  server: { port: 5173, proxy: { '/api': 'http://localhost:5000' } },
});
