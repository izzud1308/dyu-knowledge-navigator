// data:embed (second step): concept vectors for the AI enhancements (D-78), public/data/concept-vectors.json.
// Same pinned model, integrity checks, pooling and one-text-per-call rule as scripts/embed.mjs. Each concept is
// embedded as a query made from its curated labels, aliases and definitions, so a document's passages can be
// compared with it. Reuses unchanged vectors; a re-run embeds only new or edited concepts.
// Usage: node scripts/embed-concepts.mjs   (MODEL_DIR=/path/to/models to use another cache)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadEmbedder, toB64 } from '../harness/node-model.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/search/model-manifest.json'), 'utf8'));
const OUT = path.join(ROOT, 'public/data/concept-vectors.json');
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const raw = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/atlas/concepts.json'), 'utf8'));
const concepts = Array.isArray(raw) ? raw : raw.concepts;

// The text a concept is embedded as (documented in docs/AI_ENHANCEMENT_REPORT.md §3)
export const conceptText = (k) => `query: ${k.label_zh}（${k.label_en}）。${[...(k.aliases_zh || []), ...(k.aliases_en || [])].join('、')}。${k.definition_zh} ${k.definition_en}`;
const texts = concepts.map(conceptText);
const hashes = texts.map((t) => sha(t).slice(0, 16));

const old = new Map();
if (fs.existsSync(OUT)) {
  const o = JSON.parse(fs.readFileSync(OUT, 'utf8'));
  if (o.model === M.model && o.revision === M.revision && o.dtype === M.dtype) o.ids.forEach((id, i) => old.set(`${id}:${o.hashes[i]}`, o.vectors[i]));
}
const vectors = concepts.map((k, i) => old.get(`${k.id}:${hashes[i]}`) || null);
const todo = vectors.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
let timing = null;
if (todo.length) {
  const { embed, loadMs } = await loadEmbedder();
  const t1 = performance.now();
  for (const i of todo) vectors[i] = toB64(await embed(texts[i])); // one text per call
  timing = { load_ms: Math.round(loadMs), embed_ms: Math.round(performance.now() - t1), embedded: todo.length };
}
fs.writeFileSync(OUT, JSON.stringify({ model: M.model, revision: M.revision, dtype: M.dtype, dims: M.dims, note: 'Float32 vectors in base64, one per concept: labels, aliases and definitions embedded as a query (scripts/embed-concepts.mjs).', ids: concepts.map((k) => k.id), hashes, vectors }) + '\n');
console.log(`${concepts.length} concepts · ${concepts.length - todo.length} reused · ${todo.length} embedded${timing ? ` (model ${timing.load_ms} ms, embedding ${timing.embed_ms} ms)` : ''} · ${(fs.statSync(OUT).size / 1024).toFixed(0)} KB`);
