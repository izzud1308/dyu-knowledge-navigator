// Concept vectors (public/data/concept-vectors.json, made by scripts/embed-concepts.mjs with the pinned model), loaded
// only when a contribution needs them. Vectors from another model or revision are never used.
import manifest from '../search/model-manifest.json';
import { fromB64 } from '../data/store';

let pending: Promise<Record<string, Float32Array> | null> | null = null;
export function loadConceptVectors(): Promise<Record<string, Float32Array> | null> {
  pending ||= (async () => {
    try {
      const r = await fetch(`${import.meta.env.BASE_URL}data/concept-vectors.json`);
      if (!r.ok) throw new Error(String(r.status));
      const j = await r.json();
      if (j.model !== manifest.model || j.revision !== manifest.revision || j.dims !== manifest.dims) return null;
      return Object.fromEntries((j.ids as string[]).map((id, i) => [id, fromB64(j.vectors[i])]));
    } catch { pending = null; return null; }
  })();
  return pending;
}
