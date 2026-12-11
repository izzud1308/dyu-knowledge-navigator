// Semantic model client: starts the embedding worker when the first page is idle (UI_SPEC.md §2), reports progress,
// and embeds queries. Search never waits for it: until it is ready, results are keyword + concept results.
import { create } from 'zustand';
import { queryText } from './core.mjs';
import { useSettings } from '../store/settings';
import manifest from './model-manifest.json';

// idle: not started · consent: waiting for the user to allow the first download (D-71) · loading: downloading files
// (pct is real bytes) · preparing: files are in this browser, the model is starting · ready · failed · off (switched off)
export type ModelStatus = 'idle' | 'consent' | 'loading' | 'preparing' | 'ready' | 'failed' | 'off';
export type ModelTimings = { downloaded: number; downloadMs: number; loadMs: number; warmupMs: number; threads: number };
interface ModelState {
  status: ModelStatus; loaded: number; total: number;
  error: { code: string; message: string } | null; timings: ModelTimings | null;
}
export const useModel = create<ModelState>(() => ({ status: 'idle', loaded: 0, total: 0, error: null, timings: null }));
export const modelPct = (s: { loaded: number; total: number }) => (s.total ? Math.floor((100 * s.loaded) / s.total) : 0);

const RAW_HOST = import.meta.env.VITE_MODEL_HOST || 'https://huggingface.co/';
const abs = (p: string) => new URL(p, location.href).href;
let worker: Worker | null = null;
let seq = 0;
const pending = new Map<number, (v: Float32Array | null) => void>();
const vecCache = new Map<string, Float32Array>();

function spawn() {
  worker = new Worker(new URL('../workers/embed.worker.ts', import.meta.url), { type: 'module' });
  worker.onmessage = (ev) => {
    const m = ev.data;
    if (m.type === 'phase') useModel.setState({ status: m.phase === 'download' ? 'loading' : 'preparing' });
    else if (m.type === 'progress') useModel.setState({ loaded: m.loaded, total: m.total });
    else if (m.type === 'ready') useModel.setState({ status: 'ready', timings: m.timings, error: null });
    else if (m.type === 'error') { useModel.setState({ status: 'failed', error: { code: m.code, message: m.message } }); console.warn('[model]', m.code, m.message); }
    else if (m.type === 'vec') { pending.get(m.id)?.(m.vec); pending.delete(m.id); }
  };
  worker.onerror = (e) => { useModel.setState({ status: 'failed', error: { code: 'load', message: e.message || 'worker error' } }); };
}

export function startModel() {
  if (useSettings.getState().lexicalOnly) { useModel.setState({ status: 'off' }); return; }
  const st = useModel.getState().status;
  if (st === 'loading' || st === 'preparing' || st === 'ready') return;
  if (typeof Worker === 'undefined' || typeof caches === 'undefined' || typeof WebAssembly === 'undefined') {
    useModel.setState({ status: 'failed', error: { code: 'unsupported', message: 'Worker, Cache API or WebAssembly missing' } });
    return;
  }
  useModel.setState({ status: 'preparing', loaded: 0, total: 0, error: null });
  if (!worker) spawn();
  worker!.postMessage({ type: 'init', host: abs(RAW_HOST), wasmPaths: abs(`${import.meta.env.BASE_URL}ort/`) });
}

export function stopModel() {
  worker?.terminate(); worker = null;
  for (const r of pending.values()) r(null);
  pending.clear();
  useModel.setState({ status: 'off' });
}

export async function clearModelCache() {
  stopModel();
  try { await caches.delete('transformers-cache'); } catch { /* storage unavailable */ }
  vecCache.clear();
  useModel.setState({ status: useSettings.getState().lexicalOnly ? 'off' : 'consent', loaded: 0, total: 0, timings: null, error: null });
}

// Passages added in the browser (approved submissions) are embedded one per call, like the build (scripts/embed.mjs).
export function embedRaw(text: string): Promise<Float32Array | null> {
  if (!worker || useModel.getState().status !== 'ready') return Promise.resolve(null);
  const id = ++seq;
  return new Promise((resolve) => { pending.set(id, resolve); worker!.postMessage({ type: 'embed', id, text }); });
}
export function embedQuery(q: string): Promise<Float32Array | null> {
  const hit = vecCache.get(q);
  if (hit) return Promise.resolve(hit);
  if (!worker || useModel.getState().status !== 'ready') return Promise.resolve(null);
  const id = ++seq;
  return new Promise((resolve) => {
    pending.set(id, (v) => {
      if (v) { vecCache.set(q, v); if (vecCache.size > 64) vecCache.delete(vecCache.keys().next().value!); }
      resolve(v);
    });
    worker!.postMessage({ type: 'embed', id, text: queryText(q) });
  });
}

// The model file is cached under this key once it has been downloaded and checked (embed.worker.ts).
const MODEL_KEY = () => `${abs(RAW_HOST)}${manifest.model}/resolve/${manifest.revision}/onnx/model_quantized.onnx`;
async function isCached() {
  try { return !!(await (await caches.open('transformers-cache')).match(MODEL_KEY())); } catch { return false; }
}
// D-71: the first download (about 135 MB, about 1 GB of memory once loaded) needs the user's consent. A model that is
// already in this browser loads by itself; keyword + concept search works the whole time.
export async function maybeStartModel() {
  const s = useSettings.getState();
  if (s.lexicalOnly) { useModel.setState({ status: 'off' }); return; }
  if (s.semanticConsent || (await isCached())) startModel();
  else useModel.setState({ status: 'consent' });
}
export function consentAndStart() {
  useSettings.getState().setSemanticConsent(true);
  if (useSettings.getState().lexicalOnly) useSettings.getState().setLexicalOnly(false);
  startModel();
}
// Start once the first page is idle; follow the Settings switch afterwards.
export function scheduleModel() {
  const go = () => { void maybeStartModel(); };
  if ('requestIdleCallback' in window) (window as Window & typeof globalThis).requestIdleCallback(go, { timeout: 2500 });
  else setTimeout(go, 800);
  useSettings.subscribe((s, prev) => {
    if (s.lexicalOnly === prev.lexicalOnly) return;
    if (s.lexicalOnly) stopModel(); else { useModel.setState({ status: 'idle' }); void maybeStartModel(); }
  });
}
