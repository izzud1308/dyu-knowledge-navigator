// Loads the pinned multilingual-e5-small (q8) from MODEL_DIR (default ./models, git-ignored) after checking every
// file against src/search/model-manifest.json, and embeds one text per call (q8 vectors depend on their batch).
// Used by scripts/embed-concepts.mjs and harness/ai-eval.mjs --embed. scripts/embed.mjs keeps its own copy (tested 11 Dec).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const MANIFEST = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/search/model-manifest.json'), 'utf8'));
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');

export async function loadEmbedder() {
  const M = MANIFEST; const dir = process.env.MODEL_DIR || path.join(ROOT, 'models');
  for (const f of M.files) {
    const p = path.join(dir, M.model, f.path);
    if (!fs.existsSync(p)) throw new Error(`missing ${p}`);
    const b = fs.readFileSync(p);
    if (b.length !== f.size || sha(b) !== f.sha256) throw new Error(`integrity check failed: ${f.path}`);
  }
  const { env, pipeline } = await import('@huggingface/transformers');
  env.localModelPath = dir; env.allowRemoteModels = false;
  const t0 = performance.now();
  const extractor = await pipeline('feature-extraction', M.model, { dtype: M.dtype, revision: M.revision });
  const loadMs = performance.now() - t0;
  const embed = async (text) => Float32Array.from((await extractor(text, { pooling: M.pooling, normalize: M.normalize })).data);
  return { embed, loadMs };
}
export const toB64 = (v) => Buffer.from(Float32Array.from(v).buffer).toString('base64');
export const fromB64 = (s) => { const b = Buffer.from(s, 'base64'); return new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4); };
