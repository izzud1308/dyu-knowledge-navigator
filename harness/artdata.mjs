// Extracts everything the Phase 4 artboards display from the real corpus and harness output,
// so no result, count, excerpt or reference on a screen is typed by hand.
// Usage: node harness/artdata.mjs > eval/artdata.json
import { matchWords as mw0, hitsIn, snippet } from '../src/search/present.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCorpus, loadResource, buildIndex, search, why, excerpts, words, contains, linkConcepts, tokenize, meta, atlas , DATA} from './search.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = loadCorpus(['resources']);
const index = buildIndex(base);
const withR38 = buildIndex([...base, loadResource(path.join(DATA, 'submissions/R38.md'))]);
const K = meta.conceptById;
const res = Object.fromEntries([...base, loadResource(path.join(DATA, 'submissions/R38.md'))].map((r) => [r.meta.id, r]));
const matchWords = (q, u) => mw0(q, u, K);
function row(g, u, mw, idx) {
  const c = g.best.c; const m = c.meta; const w = why(g.best, u);
  const r = res[m.id] || { units: [] };
  const matching = (r.units || []).filter((x) => hitsIn(`${x.title} ${x.text} ${x.captions.join(' ')}`, mw).length).map((x) => x.number);
  return {
    rid: m.id, title: m.title_zh, title_en: m.title_en, type: m.type, unit: c.unit, number: c.number, total: m.unit_total, unitTitle: c.title,
    lang: c.lang, course: m.course_id, courseName: c.course?.name_zh || null, courseName_en: c.course?.name_en || null, unitName: c.unitRec?.name_zh || null, unitName_en: c.unitRec?.name_en || null,
    college: c.college?.name_zh || null, college_en: c.college?.name_en || null, semester: m.semester, provenance: m.provenance, license: m.license_id, access: m.access,
    person: m.author_display || m.instructor_display || null, snippet: snippet(c.text, mw), why: w, matchingUnits: matching, score: +g.best.s.toFixed(3),
  };
}
function runQuery(q, persona, ix = index, n = 6) {
  const r = search(ix, q, { persona });
  const mw = matchWords(q, r.u);
  const ex = excerpts(ix, r);
  const groups = r.groups; // the engine lists only results that can show why they matched (search.mjs)
  return {
    query: q, persona, understanding: { concepts: r.u.concepts.map((id) => ({ id, zh: K[id].label_zh, en: K[id].label_en })), alsoSearching: mw.aliases.filter((a) => !q.includes(a)).slice(0, 6), types: r.u.types, lang: r.filters.lang },
    // passages = units of the listed resources whose own text shows a query word or concept alias (same rule as the viewer's match list)
    gateOk: r.gateOk, counts: { resources: groups.length, passages: groups.map((g, i) => row(g, r.u, mw, i).matchingUnits.length || 1).reduce((a, b) => a + b, 0) },
    rows: groups.slice(0, n).map((g, i) => row(g, r.u, mw, i)),
    excerpts: ex.show ? ex.sentences.map((s) => ({ text: s.text, rid: s.rid, ref: s.ref })) : [],
    stubs: r.stubs.map((s) => s.id),
  };
}
const out = {};
out.primary = runQuery('照片太暗、對比度很低，怎麼讓細節變清楚？', 'P-CHEN');
out.primaryAfterApproval = runQuery('照片太暗、對比度很低，怎麼讓細節變清楚？', 'P-CHEN', withR38);
out.multilingual = runQuery('What is the difference between PVD and CVD?', 'P-LINH');
out.histogram = runQuery('直方圖', 'P-CHEN');
out.contribAfter = runQuery('Python 直方圖等化 照片太暗', 'P-CHEN', withR38, 4);
out.chips = Object.fromEntries(['照片太暗、對比度低', '調整分錄 練習', 'MOSFET 臨界電壓推導', 'how do diffusion models work', 'how to fix a dark low-contrast photo', 'adjusting entries practice', 'MOSFET threshold voltage derivation', '生成式 AI 怎麼產生圖片？']
  .map((q) => { const r = runQuery(q, 'P-CHEN', index, 3); return [q, r.rows.map((x) => `${x.rid} ${x.unit} ${x.number}`)]; }));
out.weak = runQuery('quantum tunneling in MRAM', 'P-CHEN');
out.restricted = runQuery('電子學(一) 第9週講義', 'P-LIN');
// viewer: R37 slides that match the primary query
{
  const r = search(index, out.primary.query, { persona: 'P-CHEN' });
  const mw = matchWords(out.primary.query, r.u);
  out.viewer = { rid: 'R37', slides: res.R37.units.map((x) => ({ n: x.number, title: x.title, hits: hitsIn(`${x.title} ${x.text} ${x.captions.join(' ')}`, mw) })) };
  out.viewer.matching = out.viewer.slides.filter((s) => s.hits.length).map((s) => s.n);
}
// wizard: alias-based suggestions for R38, course votes over course_concepts, language ratio
{
  const r38 = loadResource(path.join(DATA, 'submissions/R38.md'));
  const text = r38.units.map((u) => `${u.title}\n${u.text}`).join('\n');
  const counts = {};
  for (const l of linkConcepts(text)) counts[l.concept] = (counts[l.concept] || 0) + 1;
  const cc = JSON.parse(fs.readFileSync(path.join(DATA, 'atlas/course_concepts.json'), 'utf8'));
  const suggested = Object.keys(counts);
  const votes = {};
  for (const x of cc) if (suggested.includes(x.concept_id)) votes[x.course_id] = (votes[x.course_id] || 0) + 1;
  const chars = [...text.replace(/```[\s\S]*?```/g, '').replace(/\s/g, '')];
  const cjk = chars.filter((c) => /[㐀-鿿]/.test(c)).length;
  out.wizard = {
    pages: r38.units.map((u) => ({ n: u.number, title: u.title, chars: [...u.text.replace(/\s/g, '')].length })),
    conceptAliasCounts: Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([id, n]) => ({ id, zh: K[id].label_zh, en: K[id].label_en, n })),
    courseVotes: Object.entries(votes).sort((a, b) => b[1] - a[1]).map(([id, n]) => ({ id, name: meta.courseById[id].name_zh, n })),
    cjkShareExcludingCode: +(cjk / chars.length).toFixed(2), totalChars: chars.length, page1: r38.units[0].text,
    extracted: { pages: r38.units.length, chars: r38.units.reduce((n, u) => n + [...u.text.replace(/\s/g, '')].length, 0), formulas: (text.match(/\$[^$]+\$/g) || []).length },
    flags: /期中考|期末考|考古題|解答|答案/.test(text) ? 'exam keywords found' : 'none',
  };
}
// review: most similar existing passages to R38 by TF-IDF cosine (placeholder for the build's embedding cosine)
{
  const r38 = loadResource(path.join(DATA, 'submissions/R38.md'));
  const vec = (t) => { const m = new Map(); for (const w of tokenize(t)) m.set(w, (m.get(w) || 0) + 1); for (const [k, v] of m) m.set(k, v * index.idf(k)); return m; };
  const cos = (a, b) => { let d = 0, na = 0, nb = 0; for (const [k, v] of a) { na += v * v; if (b.has(k)) d += v * b.get(k); } for (const v of b.values()) nb += v * v; return d / (Math.sqrt(na * nb) || 1); };
  const pairs = [];
  for (const u of r38.units) {
    const a = vec(`${u.title}\n${u.text}`);
    for (const c of index.chunks) if (!c.record && c.meta.access === 'public') pairs.push({ r38page: u.number, chunk: c.id, rid: c.rid, unit: c.unit, number: c.number, title: c.meta.title_zh, unitTitle: c.title, cos: +cos(a, vec(`${c.title}\n${c.text}`)).toFixed(2) });
  }
  pairs.sort((x, y) => y.cos - x.cos);
  const seen = new Set(); out.reviewSimilar = [];
  for (const p of pairs) { if (seen.has(p.rid)) continue; seen.add(p.rid); out.reviewSimilar.push(p); if (out.reviewSimilar.length >= 3) break; }
}
// coverage: concept × course resource counts (resources tagged with the concept by alias linking, per course)
{
  const cc = JSON.parse(fs.readFileSync(path.join(DATA, 'atlas/course_concepts.json'), 'utf8'));
  const mapped = new Set(cc.map((x) => `${x.course_id}|${x.concept_id}`));
  // the coordinator (P-COORD) is signed in but not enrolled: course-restricted resources are not counted (permissions first)
  const visible = base.filter((r) => r.meta.access === 'public' || r.meta.access === 'dyu_internal');
  const hidden = base.filter((r) => !visible.includes(r));
  const tagged = {}; // rid -> set of concepts present in its chunks
  for (const c of index.chunks) { if (c.record) continue; (tagged[c.rid] ||= new Set()); for (const k of c.concepts) tagged[c.rid].add(k); }
  const table = (concepts, courses) => concepts.map((k) => ({ concept: k, zh: K[k].label_zh, cells: courses.map((co) => {
    const n = visible.filter((r) => r.meta.course_id === co && tagged[r.meta.id]?.has(k)).length;
    return { course: co, n, mapped: mapped.has(`${co}|${k}`) };
  }) }));
  const dataCourses = ['AIM-STAT1', 'AIM-AIPY', 'MDC-COLOR', 'MDC-DIP', 'SEMI-EMATH'];
  const dataConcepts = ['K-DESCSTAT', 'K-HIST', 'K-PYDATA', 'K-COLOR', 'K-ENHANCE', 'K-HISTEQ', 'K-FREQFILT', 'K-FOURIER'];
  const devCourses = ['EE-SEMIPHYS', 'EE-SSE', 'SEMI-DEVPHY', 'EE-ELEC1', 'EE-ELEC2', 'EE-ELAB'];
  const devConcepts = ['K-BAND', 'K-FERMI', 'K-DOPING', 'K-PN', 'K-MOSCAP', 'K-VT', 'K-MOSFET', 'K-BODY'];
  out.coverage = {
    dataImage: { courses: dataCourses.map((id) => ({ id, name: meta.courseById[id].name_zh, college: meta.collegeById[meta.unitById[meta.courseById[id].unit_id].college_id].name_zh })), rows: table(dataConcepts, dataCourses) },
    devices: { courses: devCourses.map((id) => ({ id, name: meta.courseById[id].name_zh })), rows: table(devConcepts, devCourses) },
  };
  const all = atlas.courses.map((c) => c.id);
  out.coverage.coursesWithoutResources = all.filter((co) => !visible.some((r) => r.meta.course_id === co)).map((id) => meta.courseById[id].name_zh);
  out.coverage.mappedButEmpty = cc.filter((x) => !visible.some((r) => r.meta.course_id === x.course_id && tagged[r.meta.id]?.has(x.concept_id)) && visible.some((r) => r.meta.course_id === x.course_id)).map((x) => `${meta.courseById[x.course_id].name_zh}｜${K[x.concept_id].label_zh}`);
  out.coverage.restrictedNotCounted = hidden.map((r) => ({ rid: r.meta.id, course: meta.courseById[r.meta.course_id]?.name_zh || null }));
}
// explore: Accounting and Information Management courses
{
  const unitCourses = atlas.courses.filter((c) => c.unit_id === 'U-AIM');
  const cc = JSON.parse(fs.readFileSync(path.join(DATA, 'atlas/course_concepts.json'), 'utf8'));
  out.exploreAIM = unitCourses.map((c) => ({ id: c.id, name: c.name_zh, year: c.year_level, resources: base.filter((r) => r.meta.course_id === c.id).map((r) => r.meta.id), concepts: cc.filter((x) => x.course_id === c.id).map((x) => K[x.concept_id].label_zh) }));
}
// course page: Digital Image Processing
{
  out.courseDIP = base.filter((r) => r.meta.course_id === 'MDC-DIP').map((r) => ({ rid: r.meta.id, title: r.meta.title_zh, type: r.meta.type, semester: r.meta.semester, provenance: r.meta.provenance, license: r.meta.license_id, size: r.meta.unit_total, person: r.meta.author_display || r.meta.instructor_display }));
  const cc = JSON.parse(fs.readFileSync(path.join(DATA, 'atlas/course_concepts.json'), 'utf8'));
  const dip = new Set(cc.filter((x) => x.course_id === 'MDC-DIP').map((x) => x.concept_id));
  const shared = {};
  for (const x of cc) if (x.course_id !== 'MDC-DIP' && dip.has(x.concept_id)) (shared[x.course_id] ||= []).push(K[x.concept_id].label_zh);
  out.courseDIPRelated = Object.entries(shared).map(([id, ks]) => ({ id, name: meta.courseById[id].name_zh, unit: meta.unitById[meta.courseById[id].unit_id].name_zh, shared: ks }));
}
// command palette: concepts and courses whose names or aliases contain the typed text, with resource counts
function palette(typed) {
  const rc = (id) => new Set(index.chunks.filter((c) => c.concepts.includes(id)).map((c) => c.rid)).size;
  const concepts = Object.values(K).filter((k) => [k.label_zh, ...k.aliases_zh].some((a) => a.includes(typed)))
    .map((k) => ({ id: k.id, zh: k.label_zh, en: k.label_en, resources: rc(k.id) }));
  const courses = atlas.courses.filter((c) => c.name_zh.includes(typed)).map((c) => ({ id: c.id, zh: c.name_zh }));
  return { typed, concepts, courses };
}
out.palette = palette('直方');
// supporting demonstrations (DEMO_STRATEGY.md §9): same engine, same rules
out.supporting = {
  accountingData: runQuery('怎麼找出帳上金額異常的交易？', 'P-CHEN', index, 6),
  designGuest: runQuery('AI 介面的易用性要注意什麼？', 'P-GUEST', index, 6),
  statsReserve: runQuery('薪水的平均數比中位數高很多，代表什麼？', 'P-CHEN', index, 6),
};
// Concept page: resources linked to a concept, each opened at the passage with the most alias matches
function conceptResources(id) {
  const k = K[id]; const al = [k.label_zh, k.label_en, ...k.aliases_zh, ...k.aliases_en];
  const by = new Map();
  for (const c of index.chunks) {
    if (!c.concepts.includes(id) || c.record) continue;
    const n = al.filter((a) => contains(`${c.title} ${c.text}`, a)).length;
    const cur = by.get(c.rid);
    if (!cur || n > cur.n) by.set(c.rid, { n, c });
  }
  return [...by.values()].sort((a, b) => b.n - a.n).map(({ c }) => ({ rid: c.rid, title: c.meta.title_zh, type: c.meta.type, course: c.course?.name_zh || null, unit: c.unit, number: c.number, unitTitle: c.title }));
}
out.conceptHISTEQ = conceptResources('K-HISTEQ');
out.conceptHIST = conceptResources('K-HIST');
// the same restricted-course search for three personas (SearchStates panel 3)
out.restrictedViews = Object.fromEntries(['P-LIN', 'P-WANG', 'P-GUEST'].map((p) => {
  const r = runQuery('電子學(一) 第9週講義', p, index, 3);
  return [p, { stubs: r.stubs, top: r.rows.slice(0, 1).map((x) => ({ rid: x.rid, title: x.title, unit: x.unit, number: x.number, total: x.total, snippet: x.snippet.text, access: x.access })) }];
}));
out.paletteSemi = palette('臨界');
out.searchable = { resources: base.length, courses: new Set(base.map((r) => r.meta.course_id).filter(Boolean)).size };
console.log(JSON.stringify(out, null, 1));
