// Embeds every passage and every test query with Xenova/multilingual-e5-small (q8), as AI_ARCHITECTURE.md §5 plans:
// "passage: " / "query: " prefixes, mean pooling, L2 normalization, 384 dimensions.
// Usage: node harness/embed.mjs [--model-dir ./models] [--with-submissions R38,R35]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { env, pipeline } from '@huggingface/transformers';
import { loadCorpus, loadResource, buildIndex , DATA} from './search.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
env.localModelPath = opt('--model-dir', path.join(ROOT, 'models')); // models/Xenova/multilingual-e5-small/… (not in the ZIP)
env.allowRemoteModels = false;
const subs = opt('--with-submissions', '').split(',').filter(Boolean);
const resources = loadCorpus(['resources']);
for (const id of subs) resources.push(loadResource(path.join(DATA, 'submissions', `${id}.md`)));
const index = buildIndex(resources);
// Integrity check before loading: the two large files at the pinned revision 761b726dd34fb83930e26aab4e9ac3899aa1fa78
// (sizes and sha256 as published by Hugging Face for that revision). Abort on any mismatch.
import crypto from 'node:crypto';
const EXPECTED = {
  'onnx/model_quantized.onnx': { size: 118308185, sha256: 'f80102d3f2a1229f387d3c81909990d8945513e347b0eab049f7de3c6f98c193' },
  'tokenizer.json': { size: 17082730, sha256: '0b44a9d7b51c3c62626640cda0e2c2f70fdacdc25bbbd68038369d14ebdf4c39' },
};
for (const [rel, want] of Object.entries(EXPECTED)) {
  const f = path.join(env.localModelPath, 'Xenova/multilingual-e5-small', rel);
  if (!fs.existsSync(f)) { console.error(`missing ${f}`); process.exit(2); }
  const buf = fs.readFileSync(f);
  const got = crypto.createHash('sha256').update(buf).digest('hex');
  if (buf.length !== want.size || got !== want.sha256) { console.error(`integrity check failed for ${rel}: ${buf.length} bytes, sha256 ${got}`); process.exit(3); }
}
const t0 = Date.now();
const extractor = await pipeline('feature-extraction', 'Xenova/multilingual-e5-small', { dtype: 'q8' });
const tLoad = Date.now() - t0;
const embed = async (texts) => {
  const out = [];
  for (let i = 0; i < texts.length; i += 16) {
    const t = await extractor(texts.slice(i, i + 16), { pooling: 'mean', normalize: true });
    out.push(...t.tolist());
  }
  return out;
};
const passageText = (c) => `passage: ${c.meta.title_zh || c.meta.title_en || ''} ${c.title}\n${c.text} ${c.captions.join(' ')}`.trim();
const t1 = Date.now();
const pv = await embed(index.chunks.map(passageText));
const tPass = Date.now() - t1;
const queries = JSON.parse(fs.readFileSync(path.join(ROOT, 'harness/queries.json'), 'utf8')).map((q) => q.query);
const extra = ['how do diffusion models work', 'What is the difference between PVD and CVD?', '照片太暗、對比度很低，怎麼讓細節變清楚？'];
const qs = [...new Set([...queries, ...extra])];
const t2 = Date.now();
const qv = await embed(qs.map((q) => `query: ${q}`));
const tQ = (Date.now() - t2) / qs.length;
const r5 = (v) => v.map((x) => Math.round(x * 1e5) / 1e5);
const tag = subs.length ? `-with-${subs.join('-')}` : '';
fs.writeFileSync(path.join(ROOT, `eval/vectors${tag}.json`), JSON.stringify({
  model: 'Xenova/multilingual-e5-small', revision: '761b726dd34fb83930e26aab4e9ac3899aa1fa78', dtype: 'q8', dims: pv[0].length,
  timing_ms: { load: tLoad, passages_total: tPass, per_query_avg: Math.round(tQ) },
  passages: Object.fromEntries(index.chunks.map((c, i) => [c.id, r5(pv[i])])), queries: Object.fromEntries(qs.map((q, i) => [q, r5(qv[i])])),
}));
console.log(`model loaded in ${tLoad} ms · ${pv.length} passages in ${tPass} ms · ${qs.length} queries, ${Math.round(tQ)} ms each · dims ${pv[0].length}`);
