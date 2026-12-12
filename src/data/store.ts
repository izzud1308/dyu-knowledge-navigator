// Loads the generated data (public/data/) and builds the index in the browser with the shared core.
import { create } from 'zustand';
import { createEngine, type Engine, type Index, type Resource } from '../search/core.mjs';
import manifest from '../search/model-manifest.json';
import { passageText } from '../search/core.mjs';
import { useSubmissions, type Submission } from '../store/submissions';
import { useModel, embedRaw } from '../search/model';

export interface DataState {
  status: 'loading' | 'ready' | 'error';
  engine: Engine | null; index: Index | null;
  resources: Record<string, Resource>; resourceList: Resource[];
  pv: Record<string, Float32Array> | null; // passage vectors (null if missing or made with another model)
  courseConcepts: { course_id: string; concept_id: string }[];
  conceptEdges: { from: string; to: string; type: string; provenance: string; status: string }[];
  courseRelations: { from: string; to: string; type: string; provenance: string; basis: string }[];
  unitsOverview: { source: string; checked: string; colleges: { college_id: string | null; units: string[] }[] } | null;
  unitSources: Record<string, any>;
  personaList: any[];
  timings: Record<string, number>;
  base: Resource[]; // the published corpus; resourceList = base + approved submissions
}
export const useData = create<DataState>(() => ({ status: 'loading', engine: null, index: null, resources: {}, resourceList: [], pv: null, courseConcepts: [], conceptEdges: [], courseRelations: [], unitsOverview: null, unitSources: {}, personaList: [], timings: {}, base: [] }));

const url = (f: string) => `${import.meta.env.BASE_URL}data/${f}`;
const getJSON = async (f: string) => { const r = await fetch(url(f)); if (!r.ok) throw new Error(`${f}: HTTP ${r.status}`); return r.json(); };

export async function loadData() {
  const t0 = performance.now();
  try {
    const [corpus, atlas, personas, subs] = await Promise.all([getJSON('corpus.json'), getJSON('atlas.json'), getJSON('personas.json'), getJSON('submissions.json')]);
    const t1 = performance.now();
    const engine = createEngine({ ...atlas, personas });
    const resourceList: Resource[] = corpus.resources;
    const index = engine.buildIndex(resourceList);
    const t2 = performance.now();
    useData.setState({
      status: 'ready', engine, index, resourceList, resources: Object.fromEntries(resourceList.map((r) => [r.meta.id, r])),
      base: resourceList, courseConcepts: atlas.courseConcepts, conceptEdges: atlas.conceptEdges, courseRelations: atlas.courseRelations, unitsOverview: atlas.unitsOverview, unitSources: atlas.unitSources, personaList: personas, timings: { fetch: Math.round(t1 - t0), index: Math.round(t2 - t1) },
    });
    useSubmissions.getState().seed(seedSubmissions(subs.submissions));
    syncApproved();
    useSubmissions.subscribe(syncApproved);
    useModel.subscribe((m, prev) => { if (m.status === 'ready' && prev.status !== 'ready') void embedApproved(); });
    loadVectors();
  } catch (e) {
    console.error(e);
    useData.setState({ status: 'error' });
  }
}

async function loadVectors() {
  try {
    const meta = await getJSON('vectors.meta.json');
    if (meta.model !== manifest.model || meta.revision !== manifest.revision || meta.dtype !== manifest.dtype) return;
    const r = await fetch(url('vectors.bin'));
    if (!r.ok) return;
    const f = new Float32Array(await r.arrayBuffer());
    if (f.length !== meta.count * meta.dims) return;
    const pv: Record<string, Float32Array> = {};
    meta.ids.forEach((id: string, i: number) => { pv[id] = f.subarray(i * meta.dims, (i + 1) * meta.dims); });
    useData.setState({ pv });
    mergeStoredVectors();
  } catch { /* hybrid stays off; keyword + concept search still works */ }
}

// D-49: the flagged seed submission (期中考古題整理) waits in the review queue after every reset. R38 and R35 are not
// seeded: R38 is created by the contribution demo from the sample PDF.
export function seedSubmissions(list: { meta: any; units: any[] }[]): Submission[] {
  return list.filter((r) => r.meta.id === 'SUB-SEED-01').map((r) => ({
    id: r.meta.id, status: 'pending', meta: { ...r.meta, unit_total: r.units.length }, units: r.units, seed: true,
    ai: { concepts: [], courses: [], type: 'note', lang: 'zh-Hant', zhPct: 0 },
    attestations: { original_work: true, no_exam_content: true, no_personal_data: true, agreed_policy_version: 'demo-1' },
    flags: r.meta.flags || [], similar: [], source: { kind: 'md', name: `${r.meta.id}.md` }, createdAt: '2026-12-10T09:00:00Z',
  }));
}
// Approved submissions join the index with the same core (rebuilds BM25 statistics, as the harness does with
// --with-submissions); their passages are embedded one per call once the model is ready.
export function syncApproved() {
  const st = useData.getState();
  if (st.status !== 'ready' || !st.engine) return;
  const approved = useSubmissions.getState().items.filter((x) => x.status === 'approved').map((x) => ({ meta: x.meta, units: x.units } as Resource));
  const ids = approved.map((r) => r.meta.id).join(',');
  if (ids === st.resourceList.slice(st.base.length).map((r) => r.meta.id).join(',')) return;
  const resourceList = [...st.base, ...approved];
  useData.setState({ resourceList, resources: Object.fromEntries(resourceList.map((r) => [r.meta.id, r])), index: st.engine.buildIndex(resourceList) });
  void embedApproved();
}
const toB64 = (v: Float32Array) => { let s = ''; const u = new Uint8Array(v.buffer, v.byteOffset, v.byteLength); for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); };
export const fromB64 = (b: string) => { const s = atob(b); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new Float32Array(u.buffer); };
// Vectors kept with approved submissions (same model revision only) join the passage vectors as soon as both exist.
function mergeStoredVectors() {
  const st = useData.getState();
  if (!st.pv) return;
  let pv: Record<string, Float32Array> | null = null;
  for (const s of useSubmissions.getState().items) {
    if (s.status !== 'approved' || s.vectors?.revision !== manifest.revision) continue;
    for (const [id, b] of Object.entries(s.vectors.byChunk)) if (!st.pv[id]) { pv ||= { ...st.pv }; pv[id] = fromB64(b); }
  }
  if (pv) useData.setState({ pv });
}
// Hybrid searches wait for this, so an approved note is never ranked without its vectors (one shared run at a time).
let embedding: Promise<void> | null = null;
export function ensureVectors(): Promise<void> {
  const st = useData.getState();
  if (!st.index || !st.pv || useModel.getState().status !== 'ready') return Promise.resolve();
  if (st.index.chunks.every((c) => st.pv![c.id])) return Promise.resolve();
  embedding ||= embedApprovedOnce().finally(() => { embedding = null; });
  return embedding;
}
function embedApproved() { return ensureVectors(); }
async function embedApprovedOnce() {
  mergeStoredVectors();
  const st = useData.getState();
  if (!st.index || !st.pv || useModel.getState().status !== 'ready') return;
  const missing = st.index.chunks.filter((c) => !st.pv![c.id]);
  if (!missing.length) return;
  const pv = { ...st.pv };
  const bySub: Record<string, Record<string, string>> = {};
  for (const c of missing) {
    const v = await embedRaw(passageText(c));
    if (v) { pv[c.id] = v; (bySub[c.rid] ||= {})[c.id] = toB64(v); }
  }
  useData.setState({ pv });
  for (const [rid, byChunk] of Object.entries(bySub)) {
    const sub = useSubmissions.getState().items.find((x) => x.id === rid);
    if (sub) useSubmissions.getState().setVectors(rid, { revision: manifest.revision, byChunk: { ...(sub.vectors?.revision === manifest.revision ? sub.vectors.byChunk : {}), ...byChunk } });
  }
}
