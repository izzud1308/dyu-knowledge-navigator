// AI suggestions for a contribution (UI_SPEC.md §9, step 3), computed in the browser and always shown as suggestions:
// concepts by dictionary alias matches (with the count as evidence), courses by shared concepts, type by a rule,
// language by character ratio. License and access are never suggested.
import type { Engine } from '../search/core.mjs';
import type { Page } from './extract';

export type ConceptSugg = { id: string; count: number };
export type CourseSugg = { id: string; shared: number };
export function suggest(engine: Engine, pages: Page[], courseConcepts: { course_id: string; concept_id: string }[]) {
  const text = pages.map((p) => `${p.title}\n${p.text}`).join('\n');
  const counts = new Map<string, number>();
  for (const l of engine.linkConcepts(text)) counts.set(l.concept, (counts.get(l.concept) || 0) + 1);
  const concepts: ConceptSugg[] = [...counts.entries()].map(([id, count]) => ({ id, count })).sort((a, b) => b.count - a.count).slice(0, 8);
  const ids = concepts.map((c) => c.id);
  const votes = new Map<string, number>();
  for (const cc of courseConcepts) if (ids.includes(cc.concept_id)) votes.set(cc.course_id, (votes.get(cc.course_id) || 0) + 1);
  const courses: CourseSugg[] = [...votes.entries()].map(([id, shared]) => ({ id, shared })).sort((a, b) => b.shared - a.shared).slice(0, 4);
  // language: share of CJK characters among letters, code blocks excluded
  const plain = text.replace(/```[\s\S]*?```/g, '').replace(/\$[^$]*\$/g, '');
  const cjk = (plain.match(/[㐀-鿿豈-﫿]/g) || []).length; const lat = (plain.match(/[A-Za-z]/g) || []).length;
  const zhPct = cjk + lat ? Math.round((100 * cjk) / (cjk + lat * 0.25)) : 0;
  const lang = zhPct >= 50 ? 'zh-Hant' : 'en';
  return { concepts, courses, type: 'note', lang, zhPct };
}
// Integrity flags shown to the reviewer (D-49): exam and answer keywords
const EXAM = ['期中考', '期末考', '考古題', '解答', '答案', 'answer key', 'exam answers'];
export const examWords = (pages: Page[]) => { const t = pages.map((p) => p.text).join('\n'); return EXAM.filter((w) => t.toLowerCase().includes(w)); };
