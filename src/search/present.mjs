// Presentation helpers shared by the app and harness/artdata.mjs: the words a result row highlights, its snippet,
// and the units ("passages") of a resource that match. Moved unchanged from harness/artdata.mjs (UI_SPEC.md §4).
import { words, contains } from './core.mjs';

const QUERY_NOISE = new Set(['find', 'material', 'resource', 'related', 'chinese', 'english']);

export function matchWords(query, u, conceptById) {
  const ws = [...new Set(words(query))].filter((w) => !QUERY_NOISE.has(w));
  const aliases = [];
  for (const id of u.concepts) { const k = conceptById[id]; aliases.push(k.label_zh, k.label_en, ...k.aliases_zh, ...k.aliases_en); }
  return { ws, aliases: [...new Set(aliases)] };
}
export function hitsIn(text, mw) {
  const found = [];
  for (const w of [...mw.ws, ...mw.aliases]) if (contains(text, w)) found.push(w);
  return [...new Set(found)];
}
export function flat(text) {
  // list markers off; table rows become "a｜b"; separator rows dropped; CJK lines joined without a space
  const lines = text.split('\n').map((l) => l.replace(/^\s*[-*]\s+/, '').trim()).filter((l) => l && !/^\|?\s*:?-{3,}/.test(l))
    .map((l) => (l.startsWith('|') ? l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()).filter(Boolean).join('｜') + '；' : l));
  let out = '';
  for (const l of lines) out += out && !/[　-〿＀-￯㐀-鿿]$/.test(out) ? ' ' + l : l;
  return out;
}
export function snippet(text, mw, max = 150) {
  // start at the sentence with the strongest evidence (query words 1.0, concept aliases 0.6, as in the excerpts);
  // continue with the following sentences up to `max` characters; never split a $…$ span
  const plain = flat(text);
  const cuts = [0];
  for (const m of plain.matchAll(/[。！？；]|\. /g)) cuts.push(m.index + m[0].length);
  const spans = [...plain.matchAll(/\$[^$]+\$/g)].map((m) => [m.index, m.index + m[0].length]);
  const inMath = (i) => spans.some(([a, z]) => i > a && i < z);
  const starts = [...new Set(cuts)].filter((i) => i < plain.length && !inMath(i)).sort((x, y) => x - y);
  let best = 0, bestScore = -1;
  starts.forEach((st, j) => {
    const sent = plain.slice(st, starts[j + 1] ?? plain.length);
    const sc = mw.ws.filter((w) => contains(sent, w)).length + 0.6 * mw.aliases.filter((w) => contains(sent, w)).length;
    if (sc > bestScore) { bestScore = sc; best = st; }
  });
  let start = best;
  // if the best sentence is near the end, show the sentences before it too (up to `max`)
  for (let j = starts.indexOf(best) - 1; j >= 0 && plain.length - starts[j] <= max; j--) start = starts[j];
  let end = Math.min(plain.length, start + max);
  const eb = Math.max(plain.lastIndexOf('。', end), plain.lastIndexOf('；', end));
  if (end < plain.length && eb > start + max * 0.5) end = eb + 1;
  for (const [a, z] of spans) if (end > a && end < z) end = z;
  let s = plain.slice(start, end).trim();
  if (start > 0) s = '…' + s;
  if (end < plain.length) s += '…';
  return { text: s, highlights: hitsIn(s, mw) };
}
// Units of a resource whose own text shows a query word or concept alias (the viewer's match list and the M count).
export const matchingUnits = (resource, mw) => (resource?.units || []).filter((x) => hitsIn(`${x.title} ${x.text} ${x.captions.join(' ')}`, mw).length).map((x) => x.number);
