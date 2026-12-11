// Loads the generated data (public/data/) and builds the index in the browser with the shared core.
import { create } from 'zustand';
import { createEngine, type Engine, type Index, type Resource } from '../search/core.mjs';
import manifest from '../search/model-manifest.json';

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
}
export const useData = create<DataState>(() => ({ status: 'loading', engine: null, index: null, resources: {}, resourceList: [], pv: null, courseConcepts: [], conceptEdges: [], courseRelations: [], unitsOverview: null, unitSources: {}, personaList: [], timings: {} }));

const url = (f: string) => `${import.meta.env.BASE_URL}data/${f}`;
const getJSON = async (f: string) => { const r = await fetch(url(f)); if (!r.ok) throw new Error(`${f}: HTTP ${r.status}`); return r.json(); };

export async function loadData() {
  const t0 = performance.now();
  try {
    const [corpus, atlas, personas] = await Promise.all([getJSON('corpus.json'), getJSON('atlas.json'), getJSON('personas.json')]);
    const t1 = performance.now();
    const engine = createEngine({ ...atlas, personas });
    const resourceList: Resource[] = corpus.resources;
    const index = engine.buildIndex(resourceList);
    const t2 = performance.now();
    useData.setState({
      status: 'ready', engine, index, resourceList, resources: Object.fromEntries(resourceList.map((r) => [r.meta.id, r])),
      courseConcepts: atlas.courseConcepts, conceptEdges: atlas.conceptEdges, courseRelations: atlas.courseRelations, unitsOverview: atlas.unitsOverview, unitSources: atlas.unitSources, personaList: personas, timings: { fetch: Math.round(t1 - t0), index: Math.round(t2 - t1) },
    });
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
  } catch { /* hybrid stays off; keyword + concept search still works */ }
}
