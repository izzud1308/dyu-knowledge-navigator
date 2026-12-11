// Verifies a results JSON: every excerpt is a verbatim substring of the passage it cites (with the right
// slide or page), every reported passage exists, and no restricted text reaches a persona without access.
// Usage: node harness/verify.mjs eval/results-<tag>.json [--with-submissions R38,R35]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCorpus, loadResource, buildIndex, personas , DATA} from './search.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = process.argv[2];
const i = process.argv.indexOf('--with-submissions');
const subs = i > 0 ? process.argv[i + 1].split(',') : [];
const resources = loadCorpus(['resources']);
for (const id of subs) resources.push(loadResource(path.join(DATA, 'submissions', `${id}.md`)));
const index = buildIndex(resources);
const byId = new Map(index.chunks.map((c) => [c.id, c]));
const unitKey = (c) => `${c.unit} ${c.number}`;
const runs = JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'));
let ex = 0, exBad = 0, leaks = 0, passages = 0;
const problems = [];
for (const r of runs) {
  const p = personas[r.persona];
  const canSee = (c) => c.meta.access === 'public' || (c.meta.access === 'dyu_internal' && !p.roles.includes('guest')) || (c.meta.access === 'course_restricted' && (p.enrolled || []).includes(c.meta.access_course_id));
  for (const x of r.passages) { passages++; const c = byId.get(x.chunk); if (!c) problems.push(`${r.id}: passage ${x.chunk} not found`); else if (!canSee(c)) { leaks++; problems.push(`${r.id}: LEAK ${x.chunk}`); } }
  for (const e of r.excerpts) {
    ex++;
    const c = index.chunks.find((k) => k.rid === e.rid && unitKey(k) === e.ref);
    const ok = c && c.text.includes(e.text.replace(/^\s*[-*]\s+/, ''));
    if (!ok) { exBad++; problems.push(`${r.id}: excerpt not verbatim in ${e.rid} ${e.ref}: ${e.text.slice(0, 40)}`); }
    if (c && !canSee(c)) { leaks++; problems.push(`${r.id}: LEAK in excerpt ${e.rid}`); }
  }
  for (const s of r.stubs || []) if (r.persona === 'P-GUEST') { leaks++; problems.push(`${r.id}: stub shown to guest ${s}`); }
}
console.log(`${file}: ${runs.length} queries · ${passages} passages checked · ${ex} excerpts (${ex - exBad} verbatim, ${exBad} not) · leaks ${leaks}`);
for (const pr of problems) console.log('  ' + pr);
process.exit(exBad || leaks ? 1 : 0);
