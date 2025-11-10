import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Aquí indicas la ruta de tu index.html si no está en la raíz
  // root: '.', 
  // build: {
  //   outDir: 'dist',
  // },
});