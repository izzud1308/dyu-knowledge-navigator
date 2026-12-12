// Submissions (P0-08, P0-09): kept in this browser. Approved ones join the search index (data/store.ts).
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Meta, Unit } from '../search/core.mjs';

export type Submission = {
  id: string; status: 'pending' | 'approved' | 'rejected'; meta: Meta; units: Unit[];
  // concepts: glossary matches; meaning: suggestions by the semantic model (D-78), present only if the model was on
  ai: { concepts: { id: string; count: number }[]; courses: { id: string; shared: number }[]; type: string; lang: string; zhPct: number; meaning?: { id: string; score: number; page: number }[] };
  attestations: { original_work: boolean; no_exam_content: boolean; no_personal_data: boolean; agreed_policy_version: string };
  flags: string[]; similar: { chunk: string; rid: string; ref: string; score: number; method: 'semantic' | 'tfidf' }[];
  source: { kind: string; name: string }; createdAt: string; decidedAt?: string; reason?: string; seed?: boolean;
  // passage vectors computed in this browser after approval (model revision + float32 in base64), so a reload can
  // search the note by meaning at once instead of waiting for the model to embed it again
  vectors?: { revision: string; byChunk: Record<string, string> };
};
interface SubState {
  items: Submission[]; seeded: boolean;
  seed: (s: Submission[]) => void;
  add: (s: Submission) => void;
  decide: (id: string, status: 'approved' | 'rejected', reason?: string) => void;
  withdraw: (id: string) => void;
  setVectors: (id: string, v: Submission['vectors']) => void;
  reset: (seeds: Submission[]) => void;
}
const store = createJSONStorage(() => { try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); return localStorage; } catch { return sessionStorage; } });
export const useSubmissions = create<SubState>()(persist((set, get) => ({
  items: [], seeded: false,
  seed: (s) => { if (!get().seeded) set({ items: [...s, ...get().items], seeded: true }); },
  add: (s) => set({ items: [s, ...get().items] }),
  decide: (id, status, reason) => set({ items: get().items.map((x) => (x.id === id ? { ...x, status, reason, decidedAt: new Date().toISOString(), meta: { ...x.meta, submission_status: status } } : x)) }),
  withdraw: (id) => set({ items: get().items.filter((x) => x.id !== id) }),
  setVectors: (id, vectors) => set({ items: get().items.map((x) => (x.id === id ? { ...x, vectors } : x)) }),
  reset: (seeds) => set({ items: seeds, seeded: true }),
}), { name: 'dyu-nav-submissions', storage: store, version: 1 }));
