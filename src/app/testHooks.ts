// Read-only hooks for automated browser tests (qa/, eval/browser-*): run the real worker and the real engine from a
// test script. They expose nothing that the page does not already have; no secrets exist in this app.
import { useData } from '../data/store';
import { useModel, embedQuery, embedRaw } from '../search/model';
import { runSearch } from '../search/engine';

declare global { interface Window { __navTest: unknown } }
window.__navTest = {
  state: () => ({ data: useData.getState().status, vectors: !!useData.getState().pv, dataTimings: useData.getState().timings, model: { ...useModel.getState() } }),
  embed: async (q: string) => { const t = performance.now(); const v = await embedQuery(q); return v ? { vec: Array.from(v), ms: performance.now() - t } : null; },
  // a passage-form text, as a contribution's pages are embedded (D-78 fixtures)
  embedPassage: async (text: string) => { const t = performance.now(); const v = await embedRaw(text); return v ? { vec: Array.from(v), ms: performance.now() - t } : null; },
  search: async (q: string, persona = 'P-CHEN', hybrid = true) => {
    const d = useData.getState();
    const qv = hybrid ? await embedQuery(q) : null;
    const v = runSearch(d, q, persona, qv);
    return { mode: v.mode, ms: v.ms, gateOk: v.gateOk, counts: v.counts, rows: v.rows.slice(0, 6).map((r) => ({ rid: r.rid, unit: r.unit, n: r.number, sim: r.why.sim })), evidence: v.evidence.map((e) => ({ rid: e.rid, ref: e.ref, text: e.text })) };
  },
};
