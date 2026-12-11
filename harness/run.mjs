// Runs every query in harness/queries.json and writes eval/results-<date>.md and .json.
// Usage: node harness/run.mjs [--with-submissions R38,R35] [--only ID,ID]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCorpus, loadResource, buildIndex, search, why, excerpts, meta , DATA} from './search.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const withSubs = (opt('--with-submissions') || '').split(',').filter(Boolean);
const only = (opt('--only') || '').split(',').filter(Boolean);
const tag = opt('--tag') || 'run';

const resources = loadCorpus(['resources']);
for (const id of withSubs) resources.push(loadResource(path.join(DATA, 'submissions', `${id}.md`)));
const index = buildIndex(resources);
// --vectors eval/vectors.json [--tau 0.83]: hybrid mode with precomputed e5 vectors
const vecFile = opt('--vectors');
const vectors = vecFile ? JSON.parse(fs.readFileSync(path.join(ROOT, vecFile), 'utf8')) : null;
const tau = opt('--tau') ? Number(opt('--tau')) : null;
const queries = JSON.parse(fs.readFileSync(path.join(ROOT, 'harness/queries.json'), 'utf8')).filter((q) => !only.length || only.includes(q.id));

const refLabel = (c) => (c.unit === 'slide' ? `投影片 ${c.number} / ${c.meta.unit_total}` : c.unit === 'page' ? `第 ${c.number} 頁 / ${c.meta.unit_total}` : c.unit === 'record' ? '連結紀錄' : `第 ${c.number} 節`);
const where = (c) => {
  if (!c.course) return c.meta.external_source || (c.unitRec ? `${c.unitRec.name_zh}（不屬於單一課程）` : '全校共用（不屬於單一課程）');
  return `${c.course.name_zh}｜${c.unitRec.name_zh}｜${c.college ? c.college.name_zh : '非學院單位'}`;
};
const out = [];
const json = [];
out.push(`# Retrieval test results (${tag})\n`);
out.push(`Corpus: ${resources.length} resources, ${index.N} passages${withSubs.length ? `, including submissions ${withSubs.join(', ')}` : ''}. Mode: ${vectors ? `**hybrid** (BM25 + alias expansion + ${vectors.model} ${vectors.dtype} embeddings, RRF k = 60${tau != null ? `, τ = ${tau}` : ''})` : '**keyword + concept** (BM25 + alias expansion). The embedding leg was not run.'}\n`);
for (const q of queries) {
  const res = search(index, q.query, { persona: q.persona, filters: q.filters || {}, dense: vectors ? { qv: vectors.queries[q.query], pv: vectors.passages } : null, tau });
  const ex = excerpts(index, res);
  const u = res.u;
  const rec = { id: q.id, query: q.query, persona: q.persona, understanding: { qlang: u.qlang, concepts: u.concepts, types: u.types, derivation: u.derivation, lang: res.filters.lang, semester: res.filters.semester, intro: u.intro }, gateOk: res.gateOk, coverage: +res.coverage.toFixed(2), resources: [], passages: [], excerpts: ex.sentences, stubs: res.stubs.map((s) => s.id), checks: [] };
  out.push(`## ${q.id} · ${q.label || ''}\n`);
  out.push(`- Query: \`${q.query}\` · persona ${q.persona}${q.filters ? ` · filters ${JSON.stringify(q.filters)}` : ''}`);
  out.push(`- Understood: concepts ${u.concepts.map((id) => meta.conceptById[id].label_zh).join('、') || '—'}; types ${u.types.join(', ') || '—'}; derivation ${u.derivation}; language filter ${res.filters.lang || '—'}; intro ${u.intro}`);
  out.push(`- Evidence gate: ${res.gateOk ? 'pass' : '**insufficient evidence**'} (coverage ${res.coverage.toFixed(2)})`);
  if (res.stubs.length) out.push(`- Restricted stubs (metadata only): ${res.stubs.map((s) => s.id).join(', ')}`);
  out.push('');
  out.push('| # | Resource | Best passage | Lang | Where | Matches | Why |');
  out.push('| --- | --- | --- | --- | --- | --- | --- |');
  res.groups.slice(0, 8).forEach((g, i) => {
    const c = g.best.c; const w = why(g.best, u);
    rec.resources.push({ rank: i + 1, rid: c.rid, unit: c.unit, number: c.number, total: c.meta.unit_total, lang: c.lang, course: c.meta.course_id, college: c.college ? c.college.id : null, matches: g.count, why: w, score: +g.best.s.toFixed(3) });
    out.push(`| ${i + 1} | ${c.rid} ${c.meta.title_zh || c.meta.title_en} | ${refLabel(c)}${c.title ? ` 「${c.title}」` : ''} | ${c.lang} | ${where(c)} | ${g.count} | ${[w.concepts.length ? `概念 ${w.concepts.join('、')}` : '', w.terms.length ? `詞 ${w.terms.join('、')}` : '', w.crossLang ? '跨語言' : '', w.boosts.filter((b) => b !== 'concept').join('/')].filter(Boolean).join('；')} |`);
  });
  res.top.slice(0, 10).forEach((x, i) => rec.passages.push({ rank: i + 1, chunk: x.c.id, score: +x.s.toFixed(4), lex: x.lex ?? null, den: x.den ?? null, sim: x.sim != null ? +x.sim.toFixed(3) : null }));
  rec.topSim = res.top[0] && res.top[0].sim != null ? +res.top[0].sim.toFixed(3) : null;
  out.push('');
  if (ex.show) {
    out.push('Source excerpts:');
    for (const s of ex.sentences) out.push(`- 「${s.text}」 — ${s.rid} ${s.ref}`);
  } else out.push(`Source excerpts: hidden (${ex.candidates} candidate sentences).`);
  // expectation checks
  for (const e of q.expect || []) {
    const rankOf = (rid) => { const i = rec.resources.findIndex((r) => r.rid === rid); return i < 0 ? Infinity : i + 1; };
    let ok = true; let note = '';
    if (e.kind === 'in_top') { ok = rankOf(e.rid) <= e.k; note = `${e.rid} in top ${e.k} (rank ${rankOf(e.rid)})`; }
    if (e.kind === 'not_in_top') { ok = rankOf(e.rid) > e.k; note = `${e.rid} not in top ${e.k} (rank ${rankOf(e.rid)})`; }
    if (e.kind === 'best_ref') { const r = rec.resources.find((x) => x.rid === e.rid); ok = !!r && e.numbers.includes(r.number); note = `${e.rid} best passage in ${e.numbers.join('/')} (got ${r ? r.number : '—'})`; }
    if (e.kind === 'gate') { ok = res.gateOk === e.value; note = `gate ${e.value ? 'passes' : 'shows insufficient evidence'}`; }
    if (e.kind === 'all_lang') { ok = rec.resources.every((r) => r.lang === e.lang); note = `all results ${e.lang}`; }
    if (e.kind === 'stub') { ok = res.stubs.some((s) => s.id === e.rid) === e.value; note = `${e.rid} stub ${e.value ? 'shown' : 'absent'}`; }
    if (e.kind === 'absent') { ok = rankOf(e.rid) === Infinity && !res.stubs.some((s) => s.id === e.rid); note = `${e.rid} absent entirely`; }
    if (e.kind === 'colleges_in_top') { const cols = new Set(rec.resources.slice(0, e.k).map((r) => r.college).filter(Boolean)); ok = cols.size >= e.min; note = `≥ ${e.min} colleges in top ${e.k} (got ${cols.size}: ${[...cols].join(', ')})`; }
    if (e.kind === 'crosslang_in_top') { const n = rec.resources.slice(0, e.k).filter((r) => r.why.crossLang).length; ok = n >= e.min; note = `≥ ${e.min} cross-language results in top ${e.k} (got ${n})`; }
    if (e.kind === 'excerpts') { ok = ex.show === e.value; note = `source excerpts ${e.value ? 'shown' : 'hidden'}`; }
    rec.checks.push({ ok, note });
  }
  if (rec.checks.length) out.push('', `Checks: ${rec.checks.map((c) => `${c.ok ? '✅' : '❌'} ${c.note}`).join(' · ')}`);
  out.push('');
  json.push(rec);
}
const passed = json.flatMap((r) => r.checks).filter((c) => c.ok).length;
const total = json.flatMap((r) => r.checks).length;
out.splice(2, 0, `Checks passed: **${passed} / ${total}**\n`);
fs.mkdirSync(path.join(ROOT, 'eval'), { recursive: true });
fs.writeFileSync(path.join(ROOT, `eval/results-${tag}.md`), out.join('\n'));
fs.writeFileSync(path.join(ROOT, `eval/results-${tag}.json`), JSON.stringify(json, null, 1));
console.log(`checks ${passed}/${total}; wrote eval/results-${tag}.md`);
for (const r of json) for (const c of r.checks) if (!c.ok) console.log(`  FAIL ${r.id}: ${c.note}`);
