// τ calibration for hybrid mode on the app's vectors (CLAUDE.md rule 8b). Development queries only: D-P1–D-P4 must pass
// the evidence gate, D-N1–D-N8 must fail. Reports each query's best similarity, the margins and every τ that works.
// Usage: node scripts/calibrate.mjs [eval/vectors-browser.json]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCorpus, buildIndex, search, contains, words } from '../harness/search.mjs';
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
console.log(rows.map((r) => `${r.id.padEnd(5)} ${r.want ? 'pass' : 'fail'}  best sim ${r.sim?.toFixed(3)}  ${r.lexicalPass ? '(passes by concept/words)' : ''}  ${r.query}`).join('\n'));
console.log(`\nmin positive sim needing the dense condition: ${Math.min(...posSims).toFixed(3)} · max negative sim: ${Math.max(...negSims).toFixed(3)}`);
console.log(`τ values that pass all 12 development checks (0.800–0.900, step 0.005): ${works.join(', ') || 'none'}`);
