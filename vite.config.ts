import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  server: {
    // AI Studio에서 편집할 때는 DISABLE_HMR 환경 변수로 HMR을 끔 (화면 깜빡임 방지)
    hmr: process.env.DISABLE_HMR !== 'true',
  },
});
