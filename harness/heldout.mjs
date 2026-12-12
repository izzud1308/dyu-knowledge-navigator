// Held-out evaluation (D-77): runs eval/heldout.json through the shipped search core in keyword + concept mode and in
// hybrid mode, with the shipped passage vectors (public/data/vectors.bin) and query vectors made by the app's worker
// (eval/heldout-query-vectors.json, written by scripts/browser-test.mjs). It reports; it never tunes anything.
// Usage: node harness/heldout.mjs [--out eval/results-heldout] [--vectors eval/heldout-query-vectors.json]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCorpus, buildIndex, search } from './search.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i >= 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, arg('--out', 'eval/results-heldout'));
const QV = path.resolve(ROOT, arg('--vectors', 'eval/heldout-query-vectors.json'));
const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));

// τ comes from the app's own config, so the report always uses the shipped threshold
const TAU = Number(fs.readFileSync(path.join(ROOT, 'src/search/config.ts'), 'utf8').match(/TAU\s*=\s*([0-9.]+)/)[1]);
const set = read('eval/heldout.json');
const meta = read('public/data/vectors.meta.json');
const qvFile = JSON.parse(fs.readFileSync(QV, 'utf8'));
if (qvFile.model !== meta.model || qvFile.revision !== meta.revision) throw new Error(`query vectors (${qvFile.model}@${qvFile.revision}) do not match passage vectors (${meta.model}@${meta.revision})`);
const decode = (b64) => new Float32Array(new Uint8Array(Buffer.from(b64, 'base64')).buffer);
const buf = fs.readFileSync(path.join(ROOT, 'public/data/vectors.bin'));
const f = new Float32Array(new Uint8Array(buf).buffer);
const pv = Object.fromEntries(meta.ids.map((id, i) => [id, f.subarray(i * meta.dims, (i + 1) * meta.dims)]));
const index = buildIndex(loadCorpus(['resources']));

// college of each resource (diagnostic: how often a listed result comes from a college unrelated to the question)
const atlas = read('public/data/atlas.json');
const courseUnit = Object.fromEntries(atlas.courses.map((c) => [c.id, c.unit_id]));
const unitCollege = Object.fromEntries(atlas.units.map((u) => [u.id, u.college_id]));
const RECORD_COLLEGE = { R16: 'COL-ENG', R17: 'COL-ENG', R21: 'COL-ENG', R36: 'COL-ENG', R27: 'COL-MGT' }; // records without a course
const collegeOf = (rid) => { const r = index.chunks.find((c) => c.rid === rid); return RECORD_COLLEGE[rid] || unitCollege[courseUnit[r?.meta.course_id]] || null; };

const rows = [];
for (const q of set.queries) {
  const vec = qvFile.queries[q.query];
  if (!vec) throw new Error(`no query vector for ${q.id}: rebuild with node scripts/browser-test.mjs`);
  const qv = decode(vec);
  const row = { id: q.id, kind: q.kind, query: q.query, persona: q.persona, rel: q.rel };
  for (const mode of ['keyword', 'hybrid']) {
    const res = search(index, q.query, { persona: q.persona, dense: mode === 'hybrid' ? { qv, pv } : null, tau: mode === 'hybrid' ? TAU : null });
    const shown = res.gateOk ? res.groups.map((g) => g.best.c.rid) : [];
    const hit = (k) => shown.slice(0, k).some((r) => q.rel.includes(r));
    let best = 0; for (const c of index.chunks) { const v = pv[c.id]; if (!v) continue; let d = 0; for (let i = 0; i < v.length; i++) d += v[i] * qv[i]; if (d > best) best = d; }
    const want = new Set(q.rel.map(collegeOf));
    row[mode] = { answered: shown.length > 0, top: shown.slice(0, 5), at1: hit(1), at3: hit(3), otherCollege: q.rel.length ? shown.slice(0, 5).filter((r) => !want.has(collegeOf(r))).length : null, bestSim: mode === 'hybrid' ? Number(best.toFixed(3)) : undefined };
  }
  rows.push(row);
}

const ans = rows.filter((r) => r.rel.length);
const off = rows.filter((r) => r.kind.startsWith('negative'));
const edge = rows.filter((r) => r.kind === 'edge-case');
const groups = [['paraphrase-zh', 'Chinese paraphrases, no glossary words'], ['english-to-zh', 'English questions, Chinese material'], ['typo-short', 'Short, abbreviated or misspelled']];
const summary = {};
for (const m of ['keyword', 'hybrid']) {
  const shown5 = ans.reduce((s, r) => s + r[m].top.length, 0);
  summary[m] = {
    answerable: ans.length, success1: ans.filter((r) => r[m].at1).length, success3: ans.filter((r) => r[m].at3).length, noAnswer: ans.filter((r) => !r[m].answered).length,
    byGroup: Object.fromEntries(groups.map(([k]) => { const g = ans.filter((r) => r.kind === k); return [k, { n: g.length, success3: g.filter((r) => r[m].at3).length }]; })),
    offTopic: off.length, offTopicAnswered: off.filter((r) => r[m].answered).length,
    edgeCases: edge.map((r) => ({ id: r.id, answered: r[m].answered, top: r[m].top })),
    resultsShownTop5: shown5, fromOtherCollege: ans.reduce((s, r) => s + (r[m].otherCollege || 0), 0),
  };
}
const result = { date: new Date().toISOString().slice(0, 10), tau: TAU, queryVectors: qvFile.source, passageVectors: `${meta.model}@${meta.revision}`, summary, rows };
fs.writeFileSync(`${OUT}.json`, JSON.stringify(result, null, 1) + '\n');

const pct = (a, b) => `${a} / ${b}`;
const L = [`# Held-out evaluation (${result.date})`, '',
  `Written by harness/heldout.mjs from eval/heldout.json (${rows.length} questions, written before they were first run and never used for tuning). Shipped search core; τ = ${TAU} from src/search/config.ts; passage vectors public/data/vectors.bin; query vectors: ${qvFile.source}.`, '',
  '| | Keyword + concept | Hybrid |', '| --- | --- | --- |',
  `| Answerable questions: right answer in top 3 | ${pct(summary.keyword.success3, ans.length)} | ${pct(summary.hybrid.success3, ans.length)} |`,
  `| Answerable questions: right answer first | ${pct(summary.keyword.success1, ans.length)} | ${pct(summary.hybrid.success1, ans.length)} |`,
  `| Answerable questions with no answer at all | ${summary.keyword.noAnswer} | ${summary.hybrid.noAnswer} |`,
  ...groups.map(([k, label]) => `| ${label}: right answer in top 3 | ${pct(summary.keyword.byGroup[k].success3, summary.keyword.byGroup[k].n)} | ${pct(summary.hybrid.byGroup[k].success3, summary.hybrid.byGroup[k].n)} |`),
  `| Off-topic set N01–N11: answered (wrong) | ${pct(summary.keyword.offTopicAnswered, off.length)} | ${pct(summary.hybrid.offTopicAnswered, off.length)} |`,
  ...edge.map((r) => `| Edge case ${r.id} (no resource teaches it): answered (wrong) | ${r.keyword.answered ? `yes (${r.keyword.top.slice(0, 2).join(', ')})` : 'no'} | ${r.hybrid.answered ? `yes (${r.hybrid.top.slice(0, 2).join(', ')})` : 'no'} |`),
  `| Listed results (top 5) from a college unrelated to the question | ${pct(summary.keyword.fromOtherCollege, summary.keyword.resultsShownTop5)} | ${pct(summary.hybrid.fromOtherCollege, summary.hybrid.resultsShownTop5)} |`,
  '', 'Edge cases are reported on their own: the off-topic result above covers N01–N11 only, so it is not a claim that nothing is ever answered wrongly.', '',
  '## Per question', '', '| ID | Group | Question | Expected (any of) | Keyword + concept: top 3 | Hybrid: top 3 | Best similarity |', '| --- | --- | --- | --- | --- | --- | --- |',
  ...rows.map((r) => { const cell = (m) => `${r[m].top.slice(0, 3).join(', ') || '—'} ${r.rel.length ? (r[m].at3 ? '✓' : '✗') : (r[m].answered ? '✗ answered' : '✓ no answer')}`;
    return `| ${r.id} | ${r.kind} | ${r.query.replace(/\|/g, '/')} | ${r.rel.join(', ') || 'none'} | ${cell('keyword')} | ${cell('hybrid')} | ${r.hybrid.bestSim.toFixed(3)} |`; }),
  '', '## Limitations', '',
  '- 37 questions written by the same author as the content; still optimistic about real use.',
  '- The corpus is tiny (216 passages, median 54 characters); real lecture material is longer and noisier.',
  '- Expected answers are strict: a listed result outside the expected set is not necessarily irrelevant.',
  '- Query vectors come from one Chrome version; other browsers or devices can give slightly different numbers.'];
fs.writeFileSync(`${OUT}.md`, L.join('\n') + '\n');
console.log(`held-out: keyword ${summary.keyword.success3}/${ans.length} top-3, hybrid ${summary.hybrid.success3}/${ans.length}; off-topic answered ${summary.keyword.offTopicAnswered}/${off.length} and ${summary.hybrid.offTopicAnswered}/${off.length}; edge cases ${edge.map((r) => `${r.id} ${r.keyword.answered ? 'answered' : 'not'}/${r.hybrid.answered ? 'answered' : 'not'}`).join(', ')}`);
