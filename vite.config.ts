import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  publicDir: 'src/public/public',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'Resume-Pedro_Henrique_Costa.pdf') {
            return 'assets/Pedro-Henrique-Costa-Resume.pdf';
          }
          if (assetInfo.name === 'Currículo-Pedro_Henrique_Costa.pdf') {
            return 'assets/Pedro-Henrique-Costa-Curriculo.pdf';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
});