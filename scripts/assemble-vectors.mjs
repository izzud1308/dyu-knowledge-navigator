// Rebuilds eval/vectors-browser.json (the harness's --vectors input for the browser-validated hybrid run) from two
// committed files: public/data/vectors.bin (passages, scripts/embed.mjs) and eval/browser-query-vectors.json (every test
// query embedded by the app's worker in Chrome, float32 in base64). No model is needed. The query file is rewritten by
// scripts/browser-test.mjs (queries phase) when the model, the queries or the browser runtime change.
// Usage: node scripts/assemble-vectors.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const meta = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/data/vectors.meta.json'), 'utf8'));
const buf = fs.readFileSync(path.join(ROOT, 'public/data/vectors.bin'));
const f = new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4);
const Q = JSON.parse(fs.readFileSync(path.join(ROOT, 'eval/browser-query-vectors.json'), 'utf8'));
if (Q.model !== meta.model || Q.revision !== meta.revision) { console.error('query vectors were made with another model or revision'); process.exit(2); }
const passages = Object.fromEntries(meta.ids.map((id, i) => [id, Array.from(f.subarray(i * meta.dims, (i + 1) * meta.dims))]));
// copy out of Node's shared buffer pool first: a pooled Buffer's offset need not be a multiple of 4
const decode = (b64) => Array.from(new Float32Array(new Uint8Array(Buffer.from(b64, 'base64')).buffer));
const queries = Object.fromEntries(Object.entries(Q.queries).map(([q, b64]) => [q, decode(b64)]));
fs.writeFileSync(path.join(ROOT, 'eval/vectors-browser.json'), JSON.stringify({ model: meta.model, revision: meta.revision, dtype: meta.dtype, dims: meta.dims, source: `passages: public/data/vectors.bin; queries: ${Q.source}`, passages, queries }));
console.log(`eval/vectors-browser.json: ${meta.ids.length} passages, ${Object.keys(queries).length} queries`);
