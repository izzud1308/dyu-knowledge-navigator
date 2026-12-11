/// <reference lib="webworker" />
// Embedding worker: runs Xenova/multilingual-e5-small (q8) with Transformers.js, off the main thread.
// 1. Downloads the pinned model files itself, with byte progress, and checks each file's size and sha256 against
//    src/search/model-manifest.json before it is cached. A file that does not match is never cached or used.
// 2. Stores them in the Cache API under the same keys Transformers.js uses ('transformers-cache', full resolve URL),
//    then loads the pipeline with remote downloads turned off, so nothing unchecked is ever loaded.
// 3. Embeds one text per call ("query: " prefix, mean pooling, L2 normalization), as the build-time vectors were made.
import { env, pipeline, type FeatureExtractionPipeline } from '@huggingface/transformers';
import manifest from '../search/model-manifest.json';

const ctx = self as unknown as DedicatedWorkerGlobalScope;
const CACHE = 'transformers-cache';
let extractor: FeatureExtractionPipeline | null = null;

type InitMsg = { type: 'init'; host: string; wasmPaths: string };
type EmbedMsg = { type: 'embed'; id: number; text: string };
type ClearMsg = { type: 'clear' };

class ModelError extends Error {
  constructor(public code: 'http' | 'network' | 'integrity' | 'storage' | 'load', message: string) { super(message); }
}

const hex = (buf: ArrayBuffer) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const fileUrl = (host: string, path: string) => `${host}${manifest.model}/resolve/${manifest.revision}/${path}`;

async function ensureFiles(host: string) {
  const cache = await caches.open(CACHE).catch(() => { throw new ModelError('storage', 'Cache API unavailable'); });
  const total = manifest.files.reduce((s, f) => s + f.size, 0);
  let done = 0; let downloaded = 0; let lastPost = 0;
  const t0 = performance.now();
  const progress = (force = false) => {
    const now = performance.now();
    if (force || now - lastPost > 200) { lastPost = now; ctx.postMessage({ type: 'progress', loaded: done, total }); }
  };
  for (const f of manifest.files) {
    const url = fileUrl(host, f.path);
    if (await cache.match(url)) { done += f.size; continue; }
    if (!downloaded) ctx.postMessage({ type: 'phase', phase: 'download' });
    let res: Response;
    try { res = await fetch(url); } catch (e) { throw new ModelError('network', `${f.path}: ${(e as Error).message}`); }
    if (!res.ok || !res.body) throw new ModelError('http', `${f.path}: HTTP ${res.status}`);
    // Stream into one buffer of the expected size (no chunk list, no extra copies), then check size and sha256.
    const buf = new Uint8Array(f.size);
    const reader = res.body.getReader();
    let got = 0;
    for (;;) {
      const { done: end, value } = await reader.read();
      if (end) break;
      if (got + value.length > f.size) { await reader.cancel(); throw new ModelError('integrity', `${f.path}: larger than ${f.size} bytes`); }
      buf.set(value, got); got += value.length; done += value.length; progress();
    }
    if (got !== f.size) throw new ModelError('integrity', `${f.path}: ${got} bytes, expected ${f.size}`);
    const digest = hex(await crypto.subtle.digest('SHA-256', buf));
    if (digest !== f.sha256) throw new ModelError('integrity', `${f.path}: sha256 ${digest.slice(0, 12)}…, expected ${f.sha256.slice(0, 12)}…`);
    try {
      await cache.put(url, new Response(buf, { headers: { 'content-type': res.headers.get('content-type') || 'application/octet-stream', 'content-length': String(got) } }));
    } catch (e) { throw new ModelError('storage', `${f.path}: ${(e as Error).message}`); }
    downloaded += got;
    progress(true);
  }
  return { downloaded, downloadMs: Math.round(performance.now() - t0) };
}

async function init({ host, wasmPaths }: InitMsg) {
  try {
    const dl = await ensureFiles(host);
    ctx.postMessage({ type: 'phase', phase: 'load' });
    env.remoteHost = host;
    // Remote downloads off: every file is in the cache now, and only checked files get there. Transformers.js needs one
    // source enabled, so "local" stays on; it reads the cache first, and the local path (./models/) is never served.
    env.allowRemoteModels = false;
    env.allowLocalModels = true;
    env.localModelPath = new URL('./models/', self.location.href).href;
    env.useBrowserCache = true;
    const wasm = env.backends.onnx.wasm!;
    wasm.wasmPaths = wasmPaths;
    wasm.numThreads = ctx.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
    const t1 = performance.now();
    try {
      // (cast: the pipeline() overloads are too large for TypeScript to infer here)
      extractor = (await (pipeline as unknown as (t: string, m: string, o: object) => Promise<unknown>)('feature-extraction', manifest.model, { dtype: 'q8', revision: manifest.revision, device: 'wasm' })) as FeatureExtractionPipeline;
    } catch (e) { throw new ModelError('load', (e as Error).message); }
    const loadMs = Math.round(performance.now() - t1);
    const t2 = performance.now();
    await extractor('query: warm-up', { pooling: 'mean', normalize: true });
    ctx.postMessage({ type: 'ready', timings: { ...dl, loadMs, warmupMs: Math.round(performance.now() - t2), threads: wasm.numThreads } });
  } catch (e) {
    const err = e instanceof ModelError ? e : new ModelError('load', (e as Error).message);
    ctx.postMessage({ type: 'error', code: err.code, message: err.message });
  }
}

ctx.onmessage = async (ev: MessageEvent<InitMsg | EmbedMsg | ClearMsg>) => {
  const m = ev.data;
  if (m.type === 'init') return init(m);
  if (m.type === 'clear') { await caches.delete(CACHE); extractor = null; ctx.postMessage({ type: 'cleared' }); return; }
  if (m.type === 'embed') {
    if (!extractor) { ctx.postMessage({ type: 'vec', id: m.id, vec: null }); return; }
    const t = performance.now();
    const out = await extractor(m.text, { pooling: 'mean', normalize: true });
    const vec = Float32Array.from(out.data as Float32Array);
    ctx.postMessage({ type: 'vec', id: m.id, vec, ms: performance.now() - t }, [vec.buffer]);
  }
};
