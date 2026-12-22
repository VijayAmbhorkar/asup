import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/react/') || id.includes('/node_modules/react-dom/')) {
            return 'react-vendor';
          }
          if (id.includes('/node_modules/gsap/') || id.includes('/node_modules/lenis/')) {
            return 'motion-vendor';
          }
          if (id.includes('/node_modules/swiper/')) {
            return 'swiper-vendor';
          }
          if (id.includes('/node_modules/react-router-dom/') || id.includes('/node_modules/react-router/')) {
            return 'router-vendor';
          }
        },
      },
    },
  },
});
