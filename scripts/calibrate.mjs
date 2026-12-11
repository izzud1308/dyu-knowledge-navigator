// τ calibration for hybrid mode on the app's vectors (CLAUDE.md rule 8b). Development queries only: D-P1–D-P4 must pass
// the evidence gate, D-N1–D-N8 must fail. Reports each query's best similarity, the margins and every τ that works.
// Usage: node scripts/calibrate.mjs [eval/vectors-browser.json]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCorpus, buildIndex, search, contains } from '../harness/search.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = process.argv[2] || 'eval/vectors-browser.json';
const V = JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'));
const Q = JSON.parse(fs.readFileSync(path.join(ROOT, 'harness/queries.json'), 'utf8')).filter((q) => /^D-[PN]\d/.test(q.id));
const index = buildIndex(loadCorpus(['resources']));
const rows = Q.map((q) => {
  const lex = search(index, q.query, { persona: q.persona });
  const hy = search(index, q.query, { persona: q.persona, dense: { qv: V.queries[q.query], pv: V.passages }, tau: 1.01 }); // τ above 1: gate without the dense condition
  const best = hy.top[0];
  const lexicalPass = hy.gateOk; // passes by concept or word coverage alone (τ cannot change it)
  return { id: q.id, query: q.query, want: q.id.startsWith('D-P'), sim: best?.sim ?? null, lexicalPass, kwGate: lex.gateOk };
});
const works = [];
for (let t = 0.8; t <= 0.9001; t += 0.005) {
  const ok = rows.every((r) => (r.lexicalPass || (r.sim != null && r.sim >= t)) === r.want);
  if (ok) works.push(+t.toFixed(3));
}
const posSims = rows.filter((r) => r.want && !r.lexicalPass).map((r) => r.sim);
const negSims = rows.filter((r) => !r.want).map((r) => r.sim);
const lines = [];
const out = (x) => { lines.push(x); console.log(x); };
out(`# τ calibration (${new Date().toISOString().slice(0, 10)})\n\nWritten by scripts/calibrate.mjs from ${file}: ${V.source || 'vectors'}. Development queries only; τ is the hybrid evidence threshold (AI_ARCHITECTURE.md §5.2a).\n\n\`\`\``);
out(rows.map((r) => `${r.id.padEnd(5)} ${r.want ? 'pass' : 'fail'}  best sim ${r.sim?.toFixed(3)}  ${r.lexicalPass ? '(passes by concept/words)' : ''}  ${r.query}`).join('\n'));
out(`\nmin positive sim needing the dense condition: ${Math.min(...posSims).toFixed(3)} · max negative sim: ${Math.max(...negSims).toFixed(3)}`);
out(`τ values that pass all 12 development checks (0.800–0.900, step 0.005): ${works.join(', ') || 'none'}`);
out('```');
// The same τ also decides which results are listed on similarity alone (no concept, curated part or query word).
// Those listings are where a τ that is too low shows: list them for every test query in the band around the choice.
const ALL = JSON.parse(fs.readFileSync(path.join(ROOT, 'harness/queries.json'), 'utf8'));
const LO = 0.845;
const simOnly = [];
for (const q of ALL) {
  const r = search(index, q.query, { persona: q.persona, filters: q.filters || {}, dense: { qv: V.queries[q.query], pv: V.passages }, tau: LO });
  const ev = (x) => x.conceptHit.length || x.partHit.length || r.qWords.some((w) => contains(`${x.c.meta.title_zh || ''} ${x.c.title} ${x.c.text} ${x.c.captions.join(' ')}`, w));
  const per = new Map();
  for (const x of r.listed) { const cur = per.get(x.c.rid) || { ev: false, x: null }; if (ev(x)) cur.ev = true; else if (!cur.x || x.sim > cur.x.sim) cur.x = x; per.set(x.c.rid, cur); }
  for (const [, v] of per) if (!v.ev && v.x) simOnly.push({ id: q.id, query: q.query, sim: v.x.sim, ref: `${v.x.c.rid} ${v.x.c.unit} ${v.x.c.number}`, title: v.x.c.title || v.x.c.meta.title_zh });
}
simOnly.sort((a, b) => b.sim - a.sim);
out(`\n## Results listed on similarity alone (τ ≥ ${LO})\n\nA reviewer marks each as relevant or not; τ should sit above the irrelevant ones that matter (the demo queries) without dropping the everyday questions that need meaning.\n\n| Query | Question | Passage | Unit title | Similarity |\n| --- | --- | --- | --- | --- |`);
for (const s of simOnly) out(`| ${s.id} | ${s.query} | ${s.ref} | ${s.title} | ${s.sim.toFixed(3)} |`);
for (const tt of [0.85, 0.855, 0.86, 0.865, 0.87]) out(`\nτ = ${tt}: ${simOnly.filter((s) => s.sim >= tt).length} similarity-only listings`);
if (process.argv[3]) fs.writeFileSync(path.join(ROOT, process.argv[3]), lines.join('\n') + '\n');
