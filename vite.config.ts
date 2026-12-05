import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const norm = id.replaceAll('\\', '/');
          if (norm.includes('node_modules')) {
            if (norm.includes('@codemirror') || norm.includes('@lezer')) return 'codemirror';
            if (norm.includes('framer-motion')) return 'motion';
            if (norm.includes('lucide-react')) return 'icons';
            if (norm.includes('ts-fsrs')) return 'fsrs';
            if (norm.includes('react') || norm.includes('scheduler')) return 'vendor';
          }
          if (norm.includes('/src/content/curriculum-map')) {
            return 'content-curriculum';
          }
          if (norm.includes('/src/content/nodes/p0')) return 'content-p0';
          if (norm.includes('/src/content/nodes/p1')) return 'content-p1';
          if (norm.includes('/src/content/nodes/p2')) return 'content-p2';
          if (norm.includes('/src/content/nodes/p3')) return 'content-p3';
          if (norm.includes('/src/content/nodes/p4-p12-previews')) return 'content-previews';
          if (norm.includes('/src/content/nodes/aa-') || norm.includes('/src/content/nodes/algorithm-arena')) {
            return 'content-arena';
          }
          if (norm.includes('/src/content/explainers/')) {
            return 'content-explainers';
          }
        },
      },
    },
  },
})
