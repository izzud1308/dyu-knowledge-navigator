// data:embed: passage vectors for the app (public/data/vectors.bin + vectors.meta.json), with the pinned model.
// Same model, prefixes, pooling and passage text as harness/embed.mjs (tested 11 Dec). Reuses every vector whose
// passage text is unchanged, so a re-run embeds only new or edited passages. The model files are read from
// MODEL_DIR (default ./models, git-ignored, never zipped) and must match src/search/model-manifest.json.
// Usage: node scripts/embed.mjs   (MODEL_DIR=/path/to/models to use another cache; ALLOW_DOWNLOAD=1 to fetch the model)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createEngine, parseResource, passageText } from '../src/search/core.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/search/model-manifest.json'), 'utf8'));
const MODEL_DIR = process.env.MODEL_DIR || path.join(ROOT, 'models');
const OUT = path.join(ROOT, 'public/data');
const C = path.join(ROOT, 'content');
const read = (p) => fs.readFileSync(path.join(C, p), 'utf8');
const json = (p) => JSON.parse(read(p));
const engine = createEngine({ concepts: json('atlas/concepts.json'), courses: json('atlas/courses.json'), units: json('atlas/units.json'), colleges: json('atlas/colleges.json'), conceptEdges: json('atlas/concept_edges.json'), personas: json('personas.json') });
const parseDir = (d) => fs.readdirSync(path.join(C, d)).filter((f) => f.endsWith('.md')).sort().map((f) => parseResource(read(`${d}/${f}`)));
// resources and submissions (submissions are indexed only after approval; their vectors are ready for that moment)
const chunks = engine.buildIndex([...parseDir('resources'), ...parseDir('submissions')]).chunks;
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const texts = chunks.map(passageText);
const hashes = texts.map((t) => sha(t).slice(0, 16));

// reuse vectors from the previous run when the passage text, model and revision are unchanged
const old = new Map();
const metaFile = path.join(OUT, 'vectors.meta.json'); const binFile = path.join(OUT, 'vectors.bin');
if (fs.existsSync(metaFile) && fs.existsSync(binFile)) {
  const om = JSON.parse(fs.readFileSync(metaFile, 'utf8'));
  if (om.model === M.model && om.revision === M.revision && om.dtype === M.dtype) {
    const buf = fs.readFileSync(binFile); const f = new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4);
    om.ids.forEach((id, i) => old.set(`${id}:${om.hashes[i]}`, f.slice(i * om.dims, (i + 1) * om.dims)));
  }
}
const todo = chunks.map((c, i) => i).filter((i) => !old.has(`${chunks[i].id}:${hashes[i]}`));
const vecs = new Array(chunks.length);
chunks.forEach((c, i) => { const v = old.get(`${c.id}:${hashes[i]}`); if (v) vecs[i] = v; });
let timing = null;
if (todo.length) {
  const { env, pipeline } = await import('@huggingface/transformers');
  if (!process.env.ALLOW_DOWNLOAD) {
    // verify the local copy before loading it
    for (const f of M.files) {
      const p = path.join(MODEL_DIR, M.model, f.path);
      if (!fs.existsSync(p)) { console.error(`missing ${p} (run with ALLOW_DOWNLOAD=1 to fetch the pinned revision)`); process.exit(2); }
      const b = fs.readFileSync(p);
      if (b.length !== f.size || sha(b) !== f.sha256) { console.error(`integrity check failed: ${f.path}`); process.exit(3); }
    }
    env.localModelPath = MODEL_DIR; env.allowRemoteModels = false;
  } else {
    env.cacheDir = MODEL_DIR; // downloads the pinned revision into MODEL_DIR, then checks it below
  }
  const t0 = Date.now();
  const extractor = await pipeline('feature-extraction', M.model, { dtype: M.dtype, revision: M.revision });
  if (process.env.ALLOW_DOWNLOAD) for (const f of M.files) {
    const p = [path.join(MODEL_DIR, M.model, f.path)].find((x) => fs.existsSync(x));
    if (!p || sha(fs.readFileSync(p)) !== f.sha256) { console.error(`integrity check failed after download: ${f.path}`); process.exit(3); }
  }
  const tLoad = Date.now() - t0; const t1 = Date.now();
  // One passage per call. The q8 model quantizes activations dynamically over the whole batch tensor, so a vector
  // depends on which other texts share its batch (11 Dec: up to 0.014 per dimension, cosine 0.996, between batch
  // sizes 16 and 1). The browser embeds one query or one new passage at a time, so build-time vectors do the same.
  for (const j of todo) {
    const out = await extractor(texts[j], { pooling: M.pooling, normalize: M.normalize });
    vecs[j] = Float32Array.from(out.data);
  }
  timing = { load_ms: tLoad, embed_ms: Date.now() - t1, embedded: todo.length };
}
const flat = new Float32Array(chunks.length * M.dims);
vecs.forEach((v, i) => flat.set(v, i * M.dims));
fs.writeFileSync(binFile, Buffer.from(flat.buffer));
fs.writeFileSync(metaFile, JSON.stringify({ model: M.model, revision: M.revision, dtype: M.dtype, dims: M.dims, pooling: M.pooling, normalize: M.normalize, prefix: 'passage: ', count: chunks.length, ids: chunks.map((c) => c.id), hashes }));
console.log(`${chunks.length} passages · ${chunks.length - todo.length} reused · ${todo.length} embedded${timing ? ` (model ${timing.load_ms} ms, embedding ${timing.embed_ms} ms)` : ''} · vectors.bin ${(flat.byteLength / 1024).toFixed(0)} KB`);
