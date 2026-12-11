// Collections (P1-04): kept in this browser only. Seeded with the demo collection of UI_COPY.md §10 on first use.
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type SavedItem = { rid: string; unit: string; number: number; note?: string; addedAt: string };
export type Todo = { id: string; text: string; done: boolean };
export type Collection = { id: string; nameKey?: string; name?: string; due?: string | null; items: SavedItem[]; todos: Todo[] };
interface CollState {
  collections: Collection[];
  save: (item: Omit<SavedItem, 'addedAt'>, collectionId?: string) => string;
  remove: (collectionId: string, rid: string, number: number) => void;
  add: (name: string) => string;
  toggleTodo: (collectionId: string, todoId: string) => void;
  addTodo: (collectionId: string, text: string) => void;
  setNote: (collectionId: string, rid: string, number: number, note: string) => void;
  reset: () => void;
  rename: (collectionId: string, name: string) => void;
  setDue: (collectionId: string, due: string | null) => void;
  clearCollections: () => void;
  clearHistory: () => void;
  history: { q: string; at: string }[];
  addHistory: (q: string) => void;
}
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
// Seed: the main story's passages (UI_SPEC.md §11). Names and to-dos come from UI_COPY.md (me.seed.*).
export const SEED: Collection[] = [
  { id: 'C-FINAL', nameKey: 'me.seed.final', due: '2027-01-11', todos: [1, 2, 3].map((n) => ({ id: `T${n}`, text: `me.seed.todo.${n}`, done: n === 1 })),
    items: [{ rid: 'R37', unit: 'slide', number: 8, addedAt: '2026-12-10' }, { rid: 'R31', unit: 'page', number: 4, addedAt: '2026-12-10' }, { rid: 'R30', unit: 'slide', number: 6, addedAt: '2026-12-10' }, { rid: 'R34', unit: 'slide', number: 6, addedAt: '2026-12-10' }] },
  { id: 'C-STATS', nameKey: 'me.seed.stats', due: null, todos: [], items: [{ rid: 'R34', unit: 'slide', number: 2, addedAt: '2026-12-08' }, { rid: 'R29', unit: 'slide', number: 3, addedAt: '2026-12-08' }] },
  { id: 'C-ACCT', nameKey: 'me.seed.acct', due: null, todos: [], items: [{ rid: 'R23', unit: 'slide', number: 8, addedAt: '2026-12-05' }, { rid: 'R24', unit: 'page', number: 2, addedAt: '2026-12-05' }] },
];
const store = createJSONStorage(() => { try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); return localStorage; } catch { return sessionStorage; } });
export const useCollections = create<CollState>()(persist((set, get) => ({
  collections: SEED,
  save: (item, collectionId) => {
    const cid = collectionId || get().collections[0]?.id || get().add('');
    set({ collections: get().collections.map((c) => (c.id !== cid || c.items.some((x) => x.rid === item.rid && x.number === item.number) ? c : { ...c, items: [...c.items, { ...item, addedAt: today() }] })) });
    return cid;
  },
  remove: (cid, rid, number) => set({ collections: get().collections.map((c) => (c.id === cid ? { ...c, items: c.items.filter((x) => !(x.rid === rid && x.number === number)) } : c)) }),
  add: (name) => { const id = `C-${Date.now()}`; set({ collections: [...get().collections, { id, name, items: [], todos: [], due: null }] }); return id; },
  toggleTodo: (cid, tid) => set({ collections: get().collections.map((c) => (c.id === cid ? { ...c, todos: c.todos.map((x) => (x.id === tid ? { ...x, done: !x.done } : x)) } : c)) }),
  addTodo: (cid, text) => set({ collections: get().collections.map((c) => (c.id === cid ? { ...c, todos: [...c.todos, { id: `T${Date.now()}`, text, done: false }] } : c)) }),
  setNote: (cid, rid, number, note) => set({ collections: get().collections.map((c) => (c.id === cid ? { ...c, items: c.items.map((x) => (x.rid === rid && x.number === number ? { ...x, note } : x)) } : c)) }),
  reset: () => set({ collections: SEED, history: [] }),
  rename: (cid, name) => set({ collections: get().collections.map((c) => (c.id === cid ? { ...c, name, nameKey: undefined } : c)) }),
  setDue: (cid, due) => set({ collections: get().collections.map((c) => (c.id === cid ? { ...c, due } : c)) }),
  clearCollections: () => set({ collections: [] }),
  clearHistory: () => set({ history: [] }),
  history: [],
  addHistory: (q) => { const h = get().history.filter((x) => x.q !== q); set({ history: [{ q, at: new Date().toISOString() }, ...h].slice(0, 20) }); },
}), { name: 'dyu-nav-collections', storage: store, version: 1 }));
