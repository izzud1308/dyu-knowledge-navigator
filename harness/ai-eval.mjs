// Evaluation of the AI enhancements (D-78) with the code and vectors that ship: src/ai/semantic.mjs,
// public/data/vectors.bin (passages) and public/data/concept-vectors.json (concepts). Writes eval/results-ai.json/.md.
// Thresholds are chosen on the dev split only (odd-numbered resources, off-topic fixtures F01–F04) by a rule fixed in
// advance (docs/AI_ENHANCEMENT_REPORT.md §4); everything else is reported as test.
// Usage: node harness/ai-eval.mjs [--embed] [--out eval/results-ai]
//   --embed  re-embeds the fixtures with the pinned local model (one text per call) into eval/ai/fixture-vectors.json
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createEngine, parseResource } from '../src/search/core.mjs';
import { profiles, relatedByMeaning, conceptScores, coursesFromRelated, pageText, dot, documentSegments } from '../src/ai/semantic.mjs';
import { MANIFEST, fromB64, toB64 } from './node-model.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, arg('--out', 'eval/results-ai'));
const C = path.join(ROOT, 'content');
const json = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const engine = createEngine({ concepts: json('content/atlas/concepts.json'), courses: json('content/atlas/courses.json'), units: json('content/atlas/units.json'), colleges: json('content/atlas/colleges.json'), conceptEdges: json('content/atlas/concept_edges.json'), personas: json('content/personas.json') });
const parseDir = (d) => fs.readdirSync(path.join(C, d)).filter((f) => f.endsWith('.md')).sort().map((f) => parseResource(fs.readFileSync(path.join(C, d, f), 'utf8')));
const resources = parseDir('resources'); const submissions = parseDir('submissions');
const chunks = engine.buildIndex([...resources, ...submissions]).chunks;
const courseConcepts = json('content/atlas/course_concepts.json');
const CC = Array.isArray(courseConcepts) ? courseConcepts : courseConcepts.course_concepts || courseConcepts.links;
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);
const r3 = (x) => Math.round(x * 1000) / 1000;

// ---- shipped vectors ----
const vm = json('public/data/vectors.meta.json');
const cvj = json('public/data/concept-vectors.json');
for (const [name, m] of [['vectors', vm], ['concept vectors', cvj]]) if (m.model !== MANIFEST.model || m.revision !== MANIFEST.revision) throw new Error(`${name}: model or revision differs from the manifest`);
if (vm.ids.join() !== chunks.map((c) => c.id).join()) throw new Error('vectors.bin does not match the current passages (run npm run data:embed)');
const buf = fs.readFileSync(path.join(ROOT, 'public/data/vectors.bin'));
const f32 = new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4);
const pv = Object.fromEntries(vm.ids.map((id, i) => [id, f32.subarray(i * vm.dims, (i + 1) * vm.dims)]));
const cv = Object.fromEntries(cvj.ids.map((id, i) => [id, fromB64(cvj.vectors[i])]));
const prof = profiles(chunks, pv);

// ---- fixtures (labelled test inputs, never shown in the app) ----
const everyday = json('eval/ai/everyday.json').fixtures;
const offtopic = json('eval/ai/offtopic.json').fixtures;
const fixtures = [...everyday, ...offtopic];
// two-topic pages, built mechanically from consecutive everyday fixtures (W01+W02, W03+W04, …) to measure what happens
// when one page covers two concepts: one vector for the whole page versus one per paragraph-sized segment (the app)
const pairs = Array.from({ length: everyday.length >> 1 }, (_, i) => { const [a, b] = [everyday[2 * i], everyday[2 * i + 1]]; return { id: `${a.id}+${b.id}`, text: `${a.text}\n\n${b.text}`, expected: [...a.expected, ...b.expected], acceptable: [...a.acceptable, ...b.acceptable] }; });
const embedList = [...fixtures, ...pairs];
const fixText = (x) => pageText(x.title || '', { title: '', text: x.text });
const FV = path.join(ROOT, 'eval/ai/fixture-vectors.json');
let embedTiming = null;
if (process.argv.includes('--embed')) {
  const { loadEmbedder } = await import('./node-model.mjs');
  const { embed, loadMs } = await loadEmbedder();
  const times = []; const vectors = [];
  for (const x of embedList) { const t0 = performance.now(); vectors.push(toB64(await embed(fixText(x)))); times.push(performance.now() - t0); }
  embedTiming = { load_ms: Math.round(loadMs), per_text_ms_median: Math.round(times.sort((a, b) => a - b)[times.length >> 1]), texts: times.length };
  fs.writeFileSync(FV, JSON.stringify({ model: MANIFEST.model, revision: MANIFEST.revision, note: 'Node vectors of the AI evaluation fixtures (harness/ai-eval.mjs --embed), one text per call.', timing: embedTiming, ids: embedList.map((x) => x.id), hashes: embedList.map((x) => sha(fixText(x))), vectors }) + '\n');
}
const fv = JSON.parse(fs.readFileSync(FV, 'utf8'));
if (fv.model !== MANIFEST.model || fv.revision !== MANIFEST.revision) throw new Error('fixture vectors: model or revision differs');
const fvec = {}; fv.ids.forEach((id, i) => { const x = embedList.find((f) => f.id === id); if (!x || sha(fixText(x)) !== fv.hashes[i]) throw new Error(`fixture ${id} changed: run with --embed`); fvec[id] = [{ id, unit: 'page', number: 1, vec: fromB64(fv.vectors[i]) }]; });
if (embedList.some((x) => !fvec[x.id])) throw new Error('fixture vectors missing: run with --embed');
const vecByText = new Map(embedList.map((x) => [fixText(x), fvec[x.id][0].vec]));

// ---- helpers ----
const num = (id) => parseInt(id.replace(/\D/g, ''), 10);
const split = (id) => (num(id) % 2 ? 'dev' : 'test');
const textOf = (rid) => chunks.filter((c) => c.rid === rid).map((c) => `${c.title}\n${c.text}`).join('\n');
// glossary concepts, the rule in src/contribute/suggest.ts: alias matches counted, top 8
const glossary = (text) => { const n = new Map(); for (const l of engine.linkConcepts(text)) n.set(l.concept, (n.get(l.concept) || 0) + 1); return [...n.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([id]) => id); };
// glossary courses, the same rule: votes from course_concepts for the suggested concepts, top 4
const glossaryCourses = (ids) => { const v = new Map(); for (const cc of CC) if (ids.includes(cc.concept_id)) v.set(cc.course_id, (v.get(cc.course_id) || 0) + 1); return [...v.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([id]) => id); };
const all = [...resources, ...submissions];
const metaOf = Object.fromEntries(all.map((r) => [r.meta.id, r.meta]));
const isResource = new Set(resources.map((r) => r.meta.id));
const collegeOf = (courseId) => { const co = engine.meta.courseById[courseId]; return co ? engine.meta.unitById[co.unit_id]?.college_id : null; };

// ---- 1. concept suggestions by meaning ----
const docs = all.filter((r) => (r.meta.concept_ids || []).length && prof.has(r.meta.id)).map((r) => r.meta.id);
const gold = Object.fromEntries(docs.map((id) => [id, metaOf[id].concept_ids]));
const rank = Object.fromEntries(docs.map((id) => [id, conceptScores(prof.get(id), cv)]));
const fixRank = Object.fromEntries(fixtures.map((x) => [x.id, conceptScores(fvec[x.id], cv)]));
const shownML = (r, floor, margin) => { if (!r.length || r[0].score < floor) return []; return r.filter((c) => c.score >= floor && c.score >= r[0].score - margin).slice(0, 3).map((c) => c.id); };
const setStats = (ids, pick) => { let tp = 0; let n = 0; let g = 0; let empty = 0; for (const id of ids) { const S = pick(id); const G = gold[id]; tp += S.filter((k) => G.includes(k)).length; n += S.length; g += G.length; if (!S.length) empty++; } const p = n ? tp / n : 0; const r = g ? tp / g : 0; return { docs: ids.length, shown: n, correct: tp, precision: r3(p), recall: r3(r), f1: r3(p + r ? (2 * p * r) / (p + r) : 0), empty }; };
const rankStats = (ids, order) => { let h1 = 0; let h3 = 0; let p3 = 0; let rr = 0; for (const id of ids) { const o = order(id); const G = gold[id]; if (G.includes(o[0])) h1++; if (o.slice(0, 3).some((k) => G.includes(k))) h3++; p3 += o.slice(0, 3).filter((k) => G.includes(k)).length / 3; const i = o.findIndex((k) => G.includes(k)); rr += i >= 0 ? 1 / (i + 1) : 0; } const n = ids.length; return { docs: n, hit1: h1, hit3: h3, p3: r3(p3 / n), mrr: r3(rr / n) }; };
const dev = docs.filter((id) => split(id) === 'dev'); const test = docs.filter((id) => split(id) === 'test');
const devOff = offtopic.filter((x) => num(x.id) <= 4); const testOff = offtopic.filter((x) => num(x.id) > 4);
// calibration rule (fixed before any score was seen): no suggestion for any dev off-topic fixture; among those settings,
// the best micro-F1 on the dev resources; ties go to the higher floor, then the smaller margin.
const devOffMax = Math.max(...devOff.map((x) => fixRank[x.id][0].score));
let best = null;
for (let f = 0.7; f <= 0.95 + 1e-9; f += 0.005) for (const m of [0.01, 0.02, 0.03, 0.05]) {
  const floor = r3(f); if (floor <= devOffMax) continue;
  const s = setStats(dev, (id) => shownML(rank[id], floor, m));
  if (!best || s.f1 > best.s.f1 || (s.f1 === best.s.f1 && (floor > best.floor || (floor === best.floor && m < best.margin)))) best = { floor, margin: m, s };
}
const CONCEPT = { floor: best.floor, margin: best.margin, k: 3 };
const conceptResults = {
  calibration: { rule: 'zero suggestions on dev off-topic fixtures F01–F04, then best micro-F1 on dev resources; ties → higher floor, smaller margin', devOffTopicMaxScore: devOffMax, chosen: CONCEPT, dev: best.s },
  testRanking: { ml: rankStats(test, (id) => rank[id].map((c) => c.id)), glossary: rankStats(test, (id) => glossary(textOf(id))) },
  testShown: {
    ml: setStats(test, (id) => shownML(rank[id], CONCEPT.floor, CONCEPT.margin)),
    glossary: setStats(test, (id) => glossary(textOf(id))),
    combined: setStats(test, (id) => [...new Set([...glossary(textOf(id)), ...shownML(rank[id], CONCEPT.floor, CONCEPT.margin)])]),
  },
  perDoc: test.map((id) => ({ id, gold: gold[id], ml: shownML(rank[id], CONCEPT.floor, CONCEPT.margin), mlTop: rank[id].slice(0, 3).map((c) => `${c.id} ${c.score}`), glossary: glossary(textOf(id)) })),
  everyday: everyday.map((x) => { const S = shownML(fixRank[x.id], CONCEPT.floor, CONCEPT.margin); const ok = [...x.expected, ...x.acceptable]; return { id: x.id, expected: x.expected, shown: S, hit: S.some((k) => x.expected.includes(k)), hit3: fixRank[x.id].slice(0, 3).some((c) => x.expected.includes(c.id)), wrong: S.filter((k) => !ok.includes(k)), top: `${fixRank[x.id][0].id} ${fixRank[x.id][0].score}`, glossary: glossary(x.text) }; }),
  twoTopicPages: pairs.map((x) => {
    const whole = shownML(conceptScores(fvec[x.id], cv), CONCEPT.floor, CONCEPT.margin);
    const segs = documentSegments([{ title: '', text: x.text }]).map((sg, i) => { const v = vecByText.get(pageText('', { title: '', text: sg.text })); if (!v) throw new Error(`segment of ${x.id} has no vector: run with --embed`); return { id: `${x.id}-${i}`, unit: 'page', number: 1, vec: v }; });
    const bySeg = shownML(conceptScores(segs, cv), CONCEPT.floor, CONCEPT.margin); const ok = [...x.expected, ...x.acceptable];
    return { id: x.id, expected: x.expected, segments: segs.length, wholePage: whole, wholeHits: x.expected.filter((k) => whole.includes(k)).length, wholeWrong: whole.filter((k) => !ok.includes(k)), segmented: bySeg, segHits: x.expected.filter((k) => bySeg.includes(k)).length, segWrong: bySeg.filter((k) => !ok.includes(k)) };
  }),
  offtopicTest: testOff.map((x) => ({ id: x.id, shown: shownML(fixRank[x.id], CONCEPT.floor, CONCEPT.margin), top: `${fixRank[x.id][0].id} ${fixRank[x.id][0].score}`, glossary: glossary(x.text) })),
  offtopicDev: devOff.map((x) => ({ id: x.id, top: `${fixRank[x.id][0].id} ${fixRank[x.id][0].score}` })),
};

// ---- 2. similar existing resources and course suggestions by meaning (new-document view) ----
const PERSONA = 'P-LIN'; // a fictional student contributor: candidates are what that persona may see
const allowed = (rid) => isResource.has(rid) && engine.allowedFor(metaOf[rid], PERSONA);
const nearest = (target, exclude, floor) => relatedByMeaning(target, prof, { exclude: new Set(exclude), allow: allowed, k: 3, floor, symmetric: false });
const devOffRel = Math.max(...devOff.map((x) => nearest(fvec[x.id], [], -1)[0]?.score ?? 0));
const REL = { floor: r3(Math.ceil((devOffRel + 1e-9) * 200) / 200), k: 3 }; // rule: the next 0.005 step above the dev off-topic maximum
const courseDocs = all.filter((r) => r.meta.course_id && prof.has(r.meta.id)).map((r) => r.meta.id);
const others = (id) => resources.filter((r) => r.meta.id !== id && r.meta.course_id === metaOf[id].course_id && allowed(r.meta.id)).length;
const courseRow = (id) => {
  const nb = nearest(prof.get(id), [id], REL.floor);
  const ml = coursesFromRelated(nb, (rid) => metaOf[rid].course_id).map((c) => c.id);
  const gl = glossaryCourses(glossary(textOf(id)));
  const g = metaOf[id].course_id;
  return { id, split: split(id), course: g, eligible: others(id) > 0, neighbours: nb.map((n) => `${n.rid} ${n.score}`), ml: ml.slice(0, 3), glossary: gl.slice(0, 3), mlHit1: ml[0] === g, mlHit3: ml.slice(0, 3).includes(g), glHit1: gl[0] === g, glHit3: gl.slice(0, 3).includes(g), mlCollege: ml[0] ? collegeOf(ml[0]) === collegeOf(g) : false, glCollege: gl[0] ? collegeOf(gl[0]) === collegeOf(g) : false };
};
const rows = courseDocs.map(courseRow);
const sumRows = (rs) => ({ docs: rs.length, mlHit1: rs.filter((r) => r.mlHit1).length, mlHit3: rs.filter((r) => r.mlHit3).length, glHit1: rs.filter((r) => r.glHit1).length, glHit3: rs.filter((r) => r.glHit3).length, mlCollege1: rs.filter((r) => r.mlCollege).length, glCollege1: rs.filter((r) => r.glCollege).length, mlNone: rs.filter((r) => !r.ml.length).length, glNone: rs.filter((r) => !r.glossary.length).length });
const testRows = rows.filter((r) => r.split === 'test');
const courseResults = {
  persona: PERSONA, calibration: { rule: 'smallest 0.005 step above the best dev off-topic (F01–F04) neighbour score', devOffTopicMaxScore: r3(devOffRel), chosen: REL },
  test: sumRows(testRows), testEligible: sumRows(testRows.filter((r) => r.eligible)), all: sumRows(rows), allEligible: sumRows(rows.filter((r) => r.eligible)),
  offtopicTest: testOff.map((x) => ({ id: x.id, neighbours: nearest(fvec[x.id], [], REL.floor).map((n) => `${n.rid} ${n.score}`), best: r3(nearest(fvec[x.id], [], -1)[0]?.score ?? 0) })),
  everyday: everyday.map((x) => ({ id: x.id, neighbours: nearest(fvec[x.id], [], REL.floor).map((n) => `${n.rid} ${n.score}`) })),
  perDoc: rows,
};
// permissions are applied before comparison: no persona ever gets a resource it may not open
const personaIds = json('content/personas.json'); const P = (Array.isArray(personaIds) ? personaIds : personaIds.personas).map((p) => p.id);
let leaks = 0;
for (const p of P) for (const id of courseDocs) for (const n of relatedByMeaning(prof.get(id), prof, { exclude: new Set([id]), allow: (rid) => isResource.has(rid) && engine.allowedFor(metaOf[rid], p), k: 5, floor: -1, symmetric: false })) if (!engine.allowedFor(metaOf[n.rid], p)) leaks++;

// ---- 3. related resources in the viewer (measured to decide; not shipped) ----
const conceptsOf = (rid) => metaOf[rid].concept_ids || [];
const curated = (rid) => resources.filter((r) => r.meta.id !== rid && r.meta.concept_ids?.some((k) => conceptsOf(rid).includes(k))).map((r) => r.meta.id);
const viewerDocs = resources.filter((r) => prof.has(r.meta.id) && conceptsOf(r.meta.id).length).map((r) => r.meta.id);
let vp3 = 0; let novel = 0; let novelOtherCollege = 0; let base = 0;
for (const id of viewerDocs) {
  const top = relatedByMeaning(prof.get(id), prof, { exclude: new Set([id]), allow: (rid) => isResource.has(rid), k: 3, floor: -1, symmetric: true });
  const cur = curated(id); vp3 += top.filter((t) => cur.includes(t.rid)).length / 3;
  for (const t of top) if (!cur.includes(t.rid)) { novel++; if (collegeOf(metaOf[t.rid].course_id) && collegeOf(metaOf[t.rid].course_id) !== collegeOf(metaOf[id].course_id)) novelOtherCollege++; }
  base += cur.length / (resources.length - 1);
}
const viewerResults = { docs: viewerDocs.length, p3SharedConcept: r3(vp3 / viewerDocs.length), randomP3: r3(base / viewerDocs.length), top3NotInCuratedList: novel, ofThoseOtherCollege: novelOtherCollege, slots: viewerDocs.length * 3 };

// ---- browser parity: the same fixtures embedded by the app's worker in Chrome (scripts/browser-test.mjs) ----
const FB = path.join(ROOT, 'eval/ai/fixture-vectors-browser.json');
let browserParity = null;
if (fs.existsSync(FB)) {
  const fb = JSON.parse(fs.readFileSync(FB, 'utf8'));
  if (fb.model === MANIFEST.model && fb.revision === MANIFEST.revision) {
    const bvec = Object.fromEntries(fb.ids.map((id, i) => [id, [{ id, unit: 'page', number: 1, vec: fromB64(fb.vectors[i]) }]]));
    let same = 0; let sameNb = 0; let maxDiff = 0; let minCos = 1; const differ = [];
    for (const x of fixtures) {
      if (!bvec[x.id]) continue;
      const br = conceptScores(bvec[x.id], cv);
      const a = shownML(fixRank[x.id], CONCEPT.floor, CONCEPT.margin); const b = shownML(br, CONCEPT.floor, CONCEPT.margin);
      if (a.join() === b.join()) same++; else differ.push({ id: x.id, node: a, browser: b });
      const na = nearest(fvec[x.id], [], REL.floor).map((n) => n.rid).join(); const nb = nearest(bvec[x.id], [], REL.floor).map((n) => n.rid).join();
      if (na === nb) sameNb++;
      maxDiff = Math.max(maxDiff, Math.abs(br[0].score - fixRank[x.id][0].score)); minCos = Math.min(minCos, dot(bvec[x.id][0].vec, fvec[x.id][0].vec));
    }
    browserParity = { source: fb.note, fixtures: fb.ids.length, sameSuggestions: same, sameNeighbours: sameNb, differ, maxTopScoreDiff: r3(maxDiff), minCosineNodeBrowser: Math.round(minCos * 10000) / 10000, browserEmbedMsMedian: fb.timing?.per_text_ms_median ?? null };
  }
}

// ---- runtime (Node, this machine): ranking work only; embedding times come from the --embed run ----
const t0 = performance.now(); for (let i = 0; i < 20; i++) for (const id of docs) { conceptScores(prof.get(id), cv); nearest(prof.get(id), [id], REL.floor); }
const perDocMs = (performance.now() - t0) / (20 * docs.length);
const runtime = { node: process.version, rankingPerDocMs: Math.round(perDocMs * 100) / 100, fixtureEmbedding: fv.timing || null, conceptVectorsBytes: fs.statSync(path.join(ROOT, 'public/data/concept-vectors.json')).size };

const result = { date: new Date().toISOString().slice(0, 10), model: MANIFEST.model, revision: MANIFEST.revision, passages: chunks.length, concepts: cvj.ids.length, splits: { devDocs: dev, testDocs: test }, concept: conceptResults, course: courseResults, leaks, viewer: viewerResults, browserParity, runtime };
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(`${OUT}.json`, JSON.stringify(result, null, 1) + '\n');

// ---- report ----
const pct = (a, b) => (b ? `${a}/${b}` : '–');
const L = [];
L.push('# AI enhancements: evaluation (D-78)', '', `Generated by \`node harness/ai-eval.mjs\` on ${result.date}. Model ${MANIFEST.model} (q8, revision ${MANIFEST.revision.slice(0, 7)}), ${chunks.length} shipped passage vectors, ${cvj.ids.length} concept vectors. Node vectors throughout; the browser makes the page vectors of a new upload itself (see limitations).`, '');
L.push('Thresholds were chosen on the dev split only (odd-numbered resources and off-topic fixtures F01–F04) by rules fixed before any score was computed. All numbers below the calibration lines are test numbers: even-numbered resources, the everyday-wording fixtures W01–W16 and the off-topic fixtures F05–F08. The fixtures were written by the author on 2026-12-12 and are labelled test inputs (eval/ai/), not resources.', '');
L.push('## 1. Concept suggestions by meaning', '', `Calibration: ${conceptResults.calibration.rule}. Highest dev off-topic score ${devOffMax}. Chosen floor **${CONCEPT.floor}**, margin ${CONCEPT.margin}, at most ${CONCEPT.k} (dev: precision ${best.s.precision}, recall ${best.s.recall}).`, '');
L.push(`Test resources (${test.length}), ranking without a floor, against the author's curated concept tags:`, '', '| method | top-1 is a curated tag | a curated tag in top 3 | P@3 | MRR |', '|---|---|---|---|---|');
for (const [k, s] of Object.entries(conceptResults.testRanking)) L.push(`| ${k} | ${pct(s.hit1, s.docs)} | ${pct(s.hit3, s.docs)} | ${s.p3} | ${s.mrr} |`);
L.push('', 'What a contributor would see (glossary: every concept whose alias appears, up to 8; meaning: the calibrated rule):', '', '| shown | suggestions | correct | precision | recall | documents with none |', '|---|---|---|---|---|---|');
for (const [k, s] of Object.entries(conceptResults.testShown)) L.push(`| ${k} | ${s.shown} | ${s.correct} | ${s.precision} | ${s.recall} | ${s.empty} |`);
const ev = conceptResults.everyday;
L.push('', `Everyday wording (W01–W16, texts that avoid every label and alias of the concept they describe, so the glossary finds nothing by construction): the expected concept was shown for **${ev.filter((e) => e.hit).length}/${ev.length}** fixtures and was in the top 3 for ${ev.filter((e) => e.hit3).length}/${ev.length}; ${ev.reduce((a, e) => a + e.wrong.length, 0)} shown suggestions were neither expected nor listed as acceptable; ${ev.filter((e) => !e.shown.length).length} fixtures got no suggestion.`, '', '| fixture | expected | shown by meaning | top score | wrong |', '|---|---|---|---|---|');
for (const e of ev) L.push(`| ${e.id} | ${e.expected.join(', ')} | ${e.shown.join(', ') || '—'} | ${e.top} | ${e.wrong.join(', ') || '—'} |`);
const tp = conceptResults.twoTopicPages; const sumK = (k) => tp.reduce((a, x) => a + (Array.isArray(x[k]) ? x[k].length : x[k]), 0);
L.push('', `Two-topic pages (each joins two consecutive everyday fixtures into one two-paragraph page, ${tp.length} pages, ${tp.length * 2} expected concepts): with one vector for the whole page, **${sumK('wholeHits')}/${tp.length * 2}** expected concepts were shown (${sumK('wholeWrong')} wrong); with one vector per paragraph-sized segment, as the app does, **${sumK('segHits')}/${tp.length * 2}** (${sumK('segWrong')} wrong). The app segments uploads because the floor was calibrated on paragraph-sized passages; this test was added after a QA upload of a two-paragraph note, and it shows fewer wrong suggestions with segments but no gain in expected concepts.`, '', '| page | expected | whole page | segmented |', '|---|---|---|---|');
for (const x of tp) L.push(`| ${x.id} | ${x.expected.join(', ')} | ${x.wholePage.join(', ') || '—'} | ${x.segmented.join(', ') || '—'} |`);
const ot = conceptResults.offtopicTest;
L.push('', `Off-topic test fixtures F05–F08: **${ot.filter((o) => o.shown.length).length}/${ot.length}** got a suggestion by meaning (${ot.map((o) => `${o.id}: ${o.shown.join(', ') || 'none'}, top ${o.top}`).join('; ')}). The glossary suggested nothing for any fixture.`, '');
L.push('## 2. Similar existing resources and course suggestion by meaning', '', `For a new document: the three closest existing resources a fictional student contributor (${PERSONA}) may open, above a floor; each votes for its course. Calibration: ${courseResults.calibration.rule}: dev maximum ${courseResults.calibration.devOffTopicMaxScore}, floor **${REL.floor}**. Baseline: the shipped rule (courses that share glossary concepts, course_concepts.json). Each document is left out of its own neighbours.`, '');
L.push('| documents | course top-1: meaning | glossary | course in top 3: meaning | glossary | college top-1: meaning | glossary | no suggestion: meaning | glossary |', '|---|---|---|---|---|---|---|---|---|');
for (const [k, s] of [['test', courseResults.test], ['test, course has another resource', courseResults.testEligible], ['all', courseResults.all], ['all, course has another resource', courseResults.allEligible]]) L.push(`| ${k} (${s.docs}) | ${s.mlHit1} | ${s.glHit1} | ${s.mlHit3} | ${s.glHit3} | ${s.mlCollege1} | ${s.glCollege1} | ${s.mlNone} | ${s.glNone} |`);
L.push('', `Off-topic test fixtures with any neighbour above the floor: **${courseResults.offtopicTest.filter((o) => o.neighbours.length).length}/${courseResults.offtopicTest.length}** (best scores ${courseResults.offtopicTest.map((o) => `${o.id} ${o.best}`).join(', ')}). Everyday fixtures with a neighbour: ${courseResults.everyday.filter((o) => o.neighbours.length).length}/${courseResults.everyday.length}.`, '', `Permission check: ${leaks} resources returned that the persona may not open (${P.length} personas × ${courseDocs.length} documents, top 5 each).`, '');
L.push('## 3. Related resources in the viewer (measured, not shipped)', '', `Symmetric similarity between existing resources, top 3 for each of ${viewerResults.docs} resources: ${viewerResults.p3SharedConcept} of the top-3 slots share a curated concept (random choice: ${viewerResults.randomP3}). ${viewerResults.top3NotInCuratedList} of ${viewerResults.slots} slots are resources the curated "shared concepts" list does not already show; ${viewerResults.ofThoseOtherCollege} of those come from another college.`, '');
L.push('## 4. Browser parity', '', browserParity ? `The ${browserParity.fixtures} fixtures embedded by the app's own worker in Chrome (${browserParity.source.replace(/^The app's embedding worker in /, '').replace(/ \(scripts.*$/, '')}): the concept suggestions are the same as with Node vectors for **${browserParity.sameSuggestions}/${browserParity.fixtures}**, the neighbours for ${browserParity.sameNeighbours}/${browserParity.fixtures}; the top concept score differs by at most ${browserParity.maxTopScoreDiff}; the lowest cosine between a Node and a browser vector of the same text is ${browserParity.minCosineNodeBrowser}.${browserParity.differ.length ? ` Different: ${browserParity.differ.map((x) => `${x.id} (Node ${x.node.join(', ') || 'none'}; Chrome ${x.browser.join(', ') || 'none'})`).join('; ')}.` : ''} Median browser time per text: ${browserParity.browserEmbedMsMedian} ms.` : 'Not run yet: scripts/browser-test.mjs writes eval/ai/fixture-vectors-browser.json.', '');
L.push('## 5. Runtime', '', `Node ${process.version} on the 2-core build machine: ranking concepts and neighbours takes ${runtime.rankingPerDocMs} ms per document (shipped vectors in memory). ${fv.timing ? `Embedding one fixture text took ${fv.timing.per_text_ms_median} ms (median of ${fv.timing.texts}; model load ${fv.timing.load_ms} ms). ` : ''}concept-vectors.json is ${(runtime.conceptVectorsBytes / 1024).toFixed(0)} KB. No new model: the browser reuses the semantic-search model the user already turned on; browser timings are in eval/browser-test.md.`, '');
L.push('## 6. Limitations', '', '- Small data: 35 documents with curated tags (17 dev, 18 test), 16 everyday and 8 off-topic fixtures. One document more or less moves a rate by several points; treat the numbers as a smoke test, not a benchmark.', '- The curated tags were written by the author, partly from the same glossary terms, which favours the glossary baseline on the resources.', '- The everyday fixtures were written by the same author who built the system (before any score was seen, and not edited afterwards). They show whether the idea works, not how often it works on real uploads.', '- Passage vectors include each resource\'s title, so titles help both the neighbours and the concept scores.', '- Leave-one-out cannot find a course that has only one resource; the "course has another resource" rows count only documents where it can.', '- The app makes page vectors of an upload in the browser (WASM); they differ slightly from Node vectors, so a score near a floor can fall on the other side; §4 measures how often on the fixtures.', '');
fs.writeFileSync(`${OUT}.md`, L.join('\n'));
console.log(`concepts: floor ${CONCEPT.floor} margin ${CONCEPT.margin} · test shown ML p ${conceptResults.testShown.ml.precision} r ${conceptResults.testShown.ml.recall} · everyday ${ev.filter((e) => e.hit).length}/${ev.length} · off-topic FP ${ot.filter((o) => o.shown.length).length}/${ot.length}`);
console.log(`courses: floor ${REL.floor} · test top1 ML ${courseResults.test.mlHit1}/${courseResults.test.docs} vs glossary ${courseResults.test.glHit1} · eligible ${courseResults.testEligible.mlHit1}/${courseResults.testEligible.docs} vs ${courseResults.testEligible.glHit1} · off-topic ${courseResults.offtopicTest.filter((o) => o.neighbours.length).length}/${courseResults.offtopicTest.length} · leaks ${leaks}`);
console.log(`viewer: p3 ${viewerResults.p3SharedConcept} (random ${viewerResults.randomP3}) · novel ${viewerResults.top3NotInCuratedList}/${viewerResults.slots}`);
