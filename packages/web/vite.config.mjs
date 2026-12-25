import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
export default defineConfig({
  plugins: [react()],
  resolve: { alias: Object.fromEntries(
    ['App','routes','assets','auth','components','services','pages'].map(name => [name, fileURLToPath(new URL('./src/' + name, import.meta.url))])
  ) },
  server: { host: process.env.HOST || 'localhost', port: Number(process.env.PORT || 3000) },
  build: { outDir: 'build' },
});
