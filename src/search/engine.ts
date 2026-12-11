// Turns one search of the shared core into what the Search page shows (CLAUDE_CODE_HANDOFF.md §4.2: components never
// compute ranking or permissions). Rows, snippets, counts and matching units follow harness/artdata.mjs.
import type { Excerpt, Meta, Scored, SearchResult } from './core.mjs';
import { matchWords, snippet, matchingUnits, type MatchWords } from './present.mjs';
import type { DataState } from '../data/store';
import { TAU } from './config';

export type Row = {
  key: string; rid: string; chunkId: string; title: string; type: string; unit: string; number: number; total: number;
  unitTitle: string; lang: string; semester: string | null; provenance: string; license: string; access: string;
  courseId: string | null; courseName: string | null; courseNameEn: string | null; unitId: string | null; unitName: string | null; unitNameEn: string | null;
  person: string | null; snippet: { text: string; highlights: string[] }; why: { concepts: { id: string; zh: string; en: string }[]; terms: string[]; sim: number | null; crossLang: boolean };
  matching: number[]; synthetic: boolean;
};
export type EvidenceItem = Excerpt & { unit: string; number: number; title: string; source: number; lang: string };
export type SearchView = {
  q: string; mode: 'hybrid' | 'lexical'; ms: number; res: SearchResult; mw: MatchWords;
  concepts: { id: string; zh: string; en: string }[]; also: string[];
  effective: { lang: string | null; semester: string | null }; detected: { lang: string | null; semester: string | null };
  gateOk: boolean; rows: Row[]; passages: Row[]; counts: { resources: number; passages: number };
  evidence: EvidenceItem[]; evidenceSources: { rid: string; title: string; refs: { unit: string; number: number }[] }[];
  stubs: Meta[]; related: { id: string; zh: string; en: string }[];
};
export type CoreFilters = { lang?: string; semester?: string; exclude?: string[] };

export function runSearch(d: DataState, q: string, persona: string, qv: Float32Array | null, filters: CoreFilters = {}): SearchView {
  const t0 = performance.now();
  const { engine, index, resources } = d;
  if (!engine || !index) throw new Error('data not loaded');
  const K = engine.meta.conceptById;
  const dense = qv && d.pv ? { qv, pv: d.pv } : null;
  const { exclude = [], ...coreF } = filters;
  const res = engine.search(index, q, { persona, filters: coreF as Record<string, string>, dense, tau: dense ? TAU : null, exclude });
  const mw = matchWords(q, res.u, K);
  const ex = engine.excerpts(index, res);
  const concept = (id: string) => ({ id, zh: K[id].label_zh as string, en: K[id].label_en as string });
  const toRow = (x: Scored): Row => {
    const c = x.c; const m = c.meta; const w = engine.why(x, res.u);
    return {
      key: c.id, rid: m.id, chunkId: c.id, title: m.title_zh || m.title_en || m.id, type: m.type, unit: c.unit, number: c.number, total: m.unit_total,
      unitTitle: c.title, lang: c.lang, semester: m.semester ?? null, provenance: m.provenance, license: m.license_id, access: m.access,
      courseId: m.course_id ?? null, courseName: c.course?.name_zh ?? null, courseNameEn: c.course?.name_en ?? null,
      unitId: c.unitRec?.id ?? null, unitName: c.unitRec?.name_zh ?? null, unitNameEn: c.unitRec?.name_en ?? null,
      person: m.author_display || m.instructor_display || null,
      snippet: snippet(c.record ? (m.description || '') : c.text, mw),
      why: { concepts: x.conceptHit.map(concept), terms: w.terms, sim: w.sim, crossLang: w.crossLang },
      matching: matchingUnits(resources[m.id], mw), synthetic: !!m.synthetic_banner,
    };
  };
  const rows = res.groups.map((g) => toRow(g.best));
  const passages = res.listed.slice(0, 50).map(toRow);
  // Evidence panel: sources numbered in order of first appearance
  const order: string[] = [];
  const evidence: EvidenceItem[] = ex.show ? ex.sentences.map((s) => {
    if (!order.includes(s.rid)) order.push(s.rid);
    const [unit, num] = s.ref.split(' ');
    const r = resources[s.rid];
    return { ...s, unit, number: Number(num), title: r?.meta.title_zh || s.rid, source: order.indexOf(s.rid) + 1, lang: r?.meta.lang === 'en' ? 'en' : 'zh-Hant' };
  }) : [];
  const evidenceSources = order.map((rid) => ({
    rid, title: resources[rid]?.meta.title_zh || rid,
    refs: [...new Map(evidence.filter((e) => e.rid === rid).map((e) => [`${e.unit}${e.number}`, { unit: e.unit, number: e.number }])).values()].sort((a, b) => a.number - b.number),
  }));
  // Related concepts only when passages scored but the gate failed (UI_SPEC.md §4): concepts of the best three, at most two
  const related = !res.gateOk && res.top.length ? [...new Set(res.top.slice(0, 3).flatMap((x) => x.c.concepts))].slice(0, 2).map(concept) : [];
  return {
    q, mode: dense ? 'hybrid' : 'lexical', ms: performance.now() - t0, res, mw,
    concepts: res.u.concepts.map(concept),
    // 同時搜尋: expansion aliases not typed by the user and not already shown as the concept chip's own labels
    also: mw.aliases.filter((a) => !q.toLowerCase().includes(a.toLowerCase()) && !res.u.concepts.some((id) => [K[id].label_zh, K[id].label_en].some((l) => l.toLowerCase() === a.toLowerCase()))).slice(0, 6),
    effective: { lang: res.filters.lang || null, semester: res.filters.semester || null }, detected: { lang: res.u.lang, semester: res.u.semester },
    gateOk: res.gateOk, rows, passages,
    counts: { resources: rows.length, passages: rows.reduce((s, r) => s + (r.matching.length || 1), 0) },
    evidence, evidenceSources, stubs: res.stubs, related,
  };
}
