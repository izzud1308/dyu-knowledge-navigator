import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import type { Plugin } from 'vite';

// The worker loads ONNX Runtime from public/ort/ (scripts/copy-runtime.mjs sets that up, so no CDN is needed).
// Rollup still emits the runtime's own 21.6 MB copy of the .wasm that it finds in the bundle; it is never fetched.
const dropBundledOrtWasm = (): Plugin => ({
  name: 'drop-bundled-ort-wasm',
  generateBundle(_, bundle) { for (const k of Object.keys(bundle)) if (/ort-wasm-simd-threaded\.jsep-.*\.wasm$/.test(k)) delete bundle[k]; },
});

// D-54: static deployment with hash routing; VITE_BASE sets the sub-path (GitHub Pages), default './'.
export default defineConfig({
  base: process.env.VITE_BASE || './',
  plugins: [react(), tailwindcss()],
  worker: { format: 'es', plugins: () => [dropBundledOrtWasm()] },
  build: { target: 'es2022', chunkSizeWarningLimit: 1200 },
  optimizeDeps: { exclude: ['@huggingface/transformers'] },
});
