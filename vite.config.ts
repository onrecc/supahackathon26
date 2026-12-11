import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // relative asset paths: works at fork.saarikko.dev/ and onrecc.github.io/supahackathon26/
  base: './',
  plugins: [react(), tailwindcss()],
});
