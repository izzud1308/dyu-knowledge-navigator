// Copies the ONNX Runtime Web files that Transformers.js loads into public/ort/, so the app does not depend on a CDN.
// Generated, git-ignored and never zipped. Usage: node scripts/copy-runtime.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(ROOT, 'node_modules/@huggingface/transformers/dist');
const out = path.join(ROOT, 'public/ort');
fs.mkdirSync(out, { recursive: true });
for (const f of ['ort-wasm-simd-threaded.jsep.mjs', 'ort-wasm-simd-threaded.jsep.wasm']) {
  const a = path.join(src, f); const b = path.join(out, f);
  if (!fs.existsSync(b) || fs.statSync(b).size !== fs.statSync(a).size) fs.copyFileSync(a, b);
}
console.log('ort runtime in public/ort');
