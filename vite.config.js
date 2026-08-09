import { defineConfig } from 'vite';
import wasm from 'vite-plugin-wasm';

/**
 * Vite configuration for the AR Educational Platform.
 * Optimized for static hosting (GitHub Pages) and WebAssembly support.
 */
export default defineConfig({
  base: './', // Relative paths for GitHub Pages compatibility
  plugins: [
    wasm() // Enable WebAssembly support for AprilTag detection
  ],
  build: {
    target: 'esnext', // Target modern browsers
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) {
            return 'three';
          }
        }
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
});
