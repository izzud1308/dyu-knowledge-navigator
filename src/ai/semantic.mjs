// AI enhancements beyond search (D-78), isolated from the search pipeline: nothing here changes BM25, fusion, τ or
// the evidence gate. Everything reuses multilingual-e5-small vectors that already exist:
//   - passage vectors shipped in public/data/vectors.bin (made at build time, one per call),
//   - concept vectors shipped in public/data/concept-vectors.json (labels, aliases and definitions, one per call),
//   - page vectors of a new contribution, made in the browser worker when the user has turned the model on.
// Shared by the app and harness/ai-eval.mjs, so the evaluated code is the shipped code.

// The text a page of a new document is embedded as: the same form as the similarity check in src/pages/Contribute.tsx
export const pageText = (docTitle, page) => `passage: ${docTitle} ${page.title}\n${page.text}`;

// Upload pages are split into paragraph-sized pieces before they are embedded, so that they match the unit the floors
// were calibrated on (the shipped passages: median 56 characters, 90% under 180, about one paragraph each). A whole PDF
// page that covers two topics would otherwise blend them into one vector that is close to neither (D-78).
export function segments(text, max = 200, min = 20) {
  const paras = text.replace(/^#+\s*/gm, '').split(/\n\s*\n/).map((x) => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const pieces = [];
  for (const para of paras) {
    if (para.length <= max) { pieces.push(para); continue; }
    let cur = '';
    for (const s of para.split(/(?<=[。！？；])|(?<=[.!?;])(?=\s)/)) { if (cur.trim() && (cur + s).length > max) { pieces.push(cur.trim()); cur = s; } else cur += s; }
    if (cur.trim()) pieces.push(cur.trim());
  }
  const out = []; let carry = ''; // very short pieces (headings, labels) join the next one
  for (const x of pieces) { const t = carry ? `${carry} ${x}` : x; if (t.length < min) { carry = t; continue; } out.push(t); carry = ''; }
  if (carry) { if (out.length) out[out.length - 1] += ` ${carry}`; else out.push(carry); }
  return out;
}
// All segments of a document, at most `cap` (evenly spread over the document) to bound the embedding time.
export function documentSegments(pages, cap = 40) {
  const all = pages.flatMap((page) => segments(page.text).map((text) => ({ page, text })));
  return all.length <= cap ? all : Array.from({ length: cap }, (_, i) => all[Math.floor((i * all.length) / cap)]);
}

export const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };

// Passages of each resource that has vectors: Map rid → [{ id, unit, number, vec }] (records: their description)
export function profiles(chunks, pv) {
  const out = new Map();
  for (const c of chunks) {
    const vec = pv[c.id]; if (!vec) continue;
    if (!out.has(c.rid)) out.set(c.rid, []);
    out.get(c.rid).push({ id: c.id, unit: c.unit, number: c.number, vec });
  }
  return out;
}

// Soft alignment: for each vector of A the best match in B, averaged. Returns the score and the closest pair.
function align(A, B) {
  let sum = 0; let best = { sim: -1, a: 0, b: 0 };
  for (let i = 0; i < A.length; i++) {
    let m = -1; let mj = 0;
    for (let j = 0; j < B.length; j++) { const s = dot(A[i].vec, B[j].vec); if (s > m) { m = s; mj = j; } }
    sum += m; if (m > best.sim) best = { sim: m, a: i, b: mj };
  }
  return { score: sum / A.length, best };
}

// Resources related by meaning to a target (an existing resource, or a new document's page vectors).
// symmetric: average both directions (resource ↔ resource); otherwise target → candidate (new document).
// Candidates pass `allow` first (permissions are applied before anything is compared).
export function relatedByMeaning(target, prof, { exclude = new Set(), allow = () => true, k = 4, floor = 0.8, symmetric = true } = {}) {
  const out = [];
  for (const [rid, vecs] of prof) {
    if (exclude.has(rid) || !allow(rid)) continue;
    const ab = align(target, vecs);
    const score = symmetric ? (ab.score + align(vecs, target).score) / 2 : ab.score;
    if (score < floor) continue;
    out.push({ rid, score: Math.round(score * 1000) / 1000, pair: { from: target[ab.best.a], to: vecs[ab.best.b], sim: Math.round(ab.best.sim * 1000) / 1000 } });
  }
  return out.sort((a, b) => b.score - a.score).slice(0, k);
}

// Concepts by meaning: each concept's score is its best similarity to any page or passage of the document.
export function conceptScores(target, cv) {
  return Object.entries(cv).map(([id, vec]) => {
    let s = -1; let at = 0;
    for (let i = 0; i < target.length; i++) { const d = dot(target[i].vec, vec); if (d > s) { s = d; at = i; } }
    return { id, score: Math.round(s * 1000) / 1000, at: target[at] };
  }).sort((a, b) => b.score - a.score);
}
// Shown only above a floor (calibrated in eval/results-ai.md), at most k, and never more than `margin` below the best.
export function suggestConcepts(target, cv, { k = 3, floor = 0, margin = 0.03 } = {}) {
  const all = conceptScores(target, cv);
  if (!all.length || all[0].score < floor) return [];
  return all.filter((c) => c.score >= floor && c.score >= all[0].score - margin).slice(0, k);
}

// Courses for a new document from its nearest existing resources (each related resource votes with its score).
export function coursesFromRelated(related, courseOf) {
  const votes = new Map();
  for (const r of related) { const c = courseOf(r.rid); if (!c) continue; const v = votes.get(c) || { id: c, score: 0, n: 0 }; v.score += r.score; v.n += 1; votes.set(c, v); }
  return [...votes.values()].sort((a, b) => b.score - a.score);
}
