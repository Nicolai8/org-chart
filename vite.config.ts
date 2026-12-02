import { defineConfig } from 'vite';

export default defineConfig({
  root: 'demo',
  server: {
    host: 'localhost',
    port: 4000,
    open: true,
  },
});
