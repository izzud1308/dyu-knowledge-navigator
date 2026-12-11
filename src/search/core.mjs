// Search core of 大葉知識導航 (DYU Knowledge Navigator), shared by the browser app and the Node test harness.
// This is harness/search.mjs as tested on 11 Dec (keyword 110 / 124, hybrid 117 / 124 checks), split so that it runs
// in a browser: no file access here. The data (atlas, personas, concept edges) is passed to createEngine().
// Keyword + concept half of AI_ARCHITECTURE.md §5 and the extractive excerpts of §6 (Mode A):
// NFKC normalization, Intl.Segmenter('zh-Hant') words + CJK bigrams, BM25 (k1 1.2, b 0.75) over
// title×2 + unit title×2 + body + captions + chunk concept aliases, longest-match concept linking,
// rule-based intents, alias expansion at weight 0.6, permission filtering before scoring, boosts,
// diversity, an evidence gate and sentence-level excerpts.
// Hybrid mode: pass Xenova/multilingual-e5-small (q8) vectors as `dense` ({ pv: { chunkId: vector }, qv: queryVector })
// and the evidence threshold `tau` (DEMO_STRATEGY.md §7.4). Without vectors it runs keyword + concept mode.

// ---------- text utilities ----------
const CJK = /[㐀-鿿豈-﫿]/;
const CJK_RUN = /[㐀-鿿豈-﫿]+/g;
export const normalize = (s) => s.normalize('NFKC').toLowerCase();
const STOP_EN = new Set('a an the of to in on for and or with by from at as is are be was were it its this that these those how what why when which who do does can i my me we our you your into about vs versus not no than then so if use using used between'.split(' '));
const STOP_ZH = new Set(['我們','你們','他們','什麼','怎麼','如何','為什麼','可以','一個','這個','那個','這樣','因為','所以','如果','還是','或是','以及','就是','不是','沒有','的是','時候','需要','應該','要怎麼','怎麼樣']);
const segmenter = new Intl.Segmenter('zh-Hant', { granularity: 'word' });
// Bigrams made only of function characters (e.g. 怎麼, 要怎, 什麼, 可以) carry no topic and are dropped.
const FUNC = new Set([...'的了是在和與及或也就都而要會可以把被讓對從到為之其並但還很更最嗎呢吧有沒不這那怎麼如何什一個我你他們得地著過能該些哪樣嗎啊喔呀吧時候']);
const PARTICLE = /[的了嗎呢吧啊喔呀]/;
const funcBigram = (bg) => (FUNC.has(bg[0]) && FUNC.has(bg[1])) || PARTICLE.test(bg);

function stem(w) {
  if (w.length > 4 && w.endsWith('ies')) return w.slice(0, -3) + 'y';
  if (w.length > 3 && w.endsWith('s') && !/(ss|us|is)$/.test(w)) return w.slice(0, -1);
  return w;
}
function mathTokens(m) {
  const out = [];
  for (const x of m.matchAll(/\\?([a-z]+)_\{?([a-z0-9]+)\}?/g)) out.push(`${x[1]}_${x[2]}`);
  for (const x of m.matchAll(/\\([a-z]+)/g)) if (!['frac', 'sqrt', 'left', 'right', 'sum', 'ln', 'cdot', 'times', 'quad', 'text', 'mathrm', 'approx'].includes(x[1])) out.push(x[1]);
  return out;
}
export function tokenize(text) {
  const t = normalize(text);
  const out = [];
  for (const m of t.matchAll(/\$([^$]+)\$/g)) out.push(...mathTokens(m[1]));
  const plain = t.replace(/\$[^$]+\$/g, ' ');
  for (const w of plain.match(/[a-z0-9_]+/g) || []) {
    if (w.length > 1 && !STOP_EN.has(w)) out.push(stem(w));
  }
  for (const run of plain.match(CJK_RUN) || []) {
    for (const s of segmenter.segment(run)) {
      if (s.isWordLike && s.segment.length >= 2 && !STOP_ZH.has(s.segment)) out.push(s.segment);
    }
    for (let i = 0; i < run.length - 1; i++) { const bg = run.slice(i, i + 2); if (!funcBigram(bg)) out.push(bg); }
  }
  return out;
}
// Word-level units of a text (segmenter words for Chinese, Latin words, math tokens): used for coverage and excerpts.
export function words(text) {
  const t = normalize(text);
  const out = [];
  for (const m of t.matchAll(/\$([^$]+)\$/g)) out.push(...mathTokens(m[1]));
  const plain = t.replace(/\$[^$]+\$/g, ' ');
  for (const w of plain.match(/[a-z0-9_]+/g) || []) if (w.length > 1 && !STOP_EN.has(w)) out.push(stem(w));
  for (const run of plain.match(CJK_RUN) || []) for (const s of segmenter.segment(run)) if (s.isWordLike && s.segment.length >= 2 && !STOP_ZH.has(s.segment) && !funcBigram(s.segment.slice(0, 2))) out.push(s.segment);
  return out;
}
// Does a text contain a word or alias? Chinese by substring, Latin by word boundary (hyphens read as spaces).
const latinNorm = (s) => normalize(s).replace(/-/g, ' ');
export function contains(text, w) {
  const t = latinNorm(text); const a = latinNorm(w);
  if (CJK.test(a)) return t.includes(a);
  if (a.includes('_')) return t.includes(a);
  return new RegExp(`(?<![a-z0-9_])${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}s?(?![a-z0-9_])`).test(t);
}
const isCJKToken = (t) => CJK.test(t);
export const detectLang = (s) => {
  const chars = [...s.replace(/\s|\$[^$]*\$/g, '')];
  const cjk = chars.filter((c) => CJK.test(c)).length;
  const lat = chars.filter((c) => /[A-Za-z]/.test(c)).length;
  if (!cjk && !lat) return 'zh-Hant';
  return cjk / (cjk + lat * 0.25) >= 0.5 ? 'zh-Hant' : 'en';
};

// Latin aliases match whole words, allowing a plural ending (diffusion model → diffusion models).
const latinRe = (a) => new RegExp(`(?<![a-z0-9_])${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:s|es)?(?![a-z0-9_])`, 'g');

// ---------- corpus parsing (Markdown with front-matter and <!-- slide: n | title: … --> markers) ----------
function parseFrontMatter(src) {
  const m = src.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error('missing front-matter');
  const meta = {};
  for (const line of m[1].split('\n')) {
    const mm = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!mm) continue;
    let v = mm[2].trim();
    if (v.startsWith('[') && v.endsWith(']')) v = v.slice(1, -1).split(',').map((s) => s.trim()).filter(Boolean);
    else if (v === 'true' || v === 'false') v = v === 'true';
    else if (v === 'null') v = null;
    else if (/^\d+$/.test(v)) v = Number(v);
    meta[mm[1]] = v;
  }
  return { meta, body: m[2] };
}
export function parseResource(src) {
  const { meta, body } = parseFrontMatter(src);
  const units = [];
  const re = /<!--\s*(slide|page|section):\s*(\d+)(?:\s*\|\s*title:\s*(.*?))?\s*-->/g;
  const marks = [...body.matchAll(re)];
  marks.forEach((m, i) => {
    const end = i + 1 < marks.length ? marks[i + 1].index : body.length;
    let raw = body.slice(m.index + m[0].length, end).trim();
    const captions = [...raw.matchAll(/<!--\s*figure:\s*(.*?)\s*-->/g)].map((x) => x[1]);
    raw = raw.replace(/<!--\s*figure:.*?-->/g, '').replace(/!\[[^\]]*\]\([^)]*\)/g, '').trim();
    units.push({ unit: m[1], number: Number(m[2]), title: (m[3] || '').trim(), text: raw, captions });
  });
  const total = units.length;
  return { meta: { ...meta, unit_total: total }, units };
}

// Embedding input for a passage (harness/embed.mjs, unchanged): "passage: " + resource title + unit title, body, captions.
export const passageText = (c) => `passage: ${c.meta.title_zh || c.meta.title_en || ''} ${c.title}\n${c.text} ${c.captions.join(' ')}`.trim();
export const queryText = (q) => `query: ${q}`;

export function createEngine({ concepts, courses, units, colleges, conceptEdges, personas: personaList }) {
  const atlas = { concepts, courses, units, colleges };
  const personas = Object.fromEntries(personaList.map((p) => [p.id, p]));
  const courseById = Object.fromEntries(atlas.courses.map((c) => [c.id, c]));
  const unitById = Object.fromEntries(atlas.units.map((u) => [u.id, u]));
  const collegeById = Object.fromEntries(atlas.colleges.map((c) => [c.id, c]));
  const conceptById = Object.fromEntries(atlas.concepts.map((c) => [c.id, c]));
  // curated part_of children (K-PVD part_of K-TFDEP): used only to decide whether a result can be listed and explained
  const partsOf = {};
  for (const e of conceptEdges) if (e.type === 'part_of' && e.provenance === 'curated' && e.status === 'accepted') (partsOf[e.to] ||= []).push(e.from);

  // ---------- concept linking (longest match, non-overlapping) ----------
  const aliasIndex = [];
  for (const c of atlas.concepts) {
    const names = new Set([c.label_zh, c.label_en, ...c.aliases_zh, ...c.aliases_en]);
    for (const n of names) if (n) aliasIndex.push({ alias: normalize(n).replace(/(?<=[a-z0-9])-(?=[a-z0-9])/g, ' '), concept: c.id });
  }
  aliasIndex.sort((a, b) => b.alias.length - a.alias.length);
  function linkConcepts(text) {
    const t = normalize(text).replace(/(?<=[a-z0-9])-(?=[a-z0-9])/g, ' ');
    const taken = new Array(t.length).fill(false);
    const found = [];
    for (const { alias, concept } of aliasIndex) {
      const hits = [];
      if (CJK.test(alias)) {
        let i = t.indexOf(alias);
        while (i >= 0) { hits.push([i, i + alias.length]); i = t.indexOf(alias, i + 1); }
      } else {
        for (const m of t.matchAll(latinRe(alias))) hits.push([m.index, m.index + alias.length]);
      }
      for (const [s, e] of hits) {
        if (taken.slice(s, e).some(Boolean)) continue;
        for (let k = s; k < e; k++) taken[k] = true;
        found.push({ concept, alias, start: s });
      }
    }
    // symbols, matched as math tokens
    const toks = new Set(tokenize(text));
    for (const c of atlas.concepts) for (const sym of c.symbols || []) {
      const st = mathTokens(normalize(sym))[0] || normalize(sym);
      if (st.includes('_') && toks.has(st)) found.push({ concept: c.id, alias: sym, start: -1 });
    }
    return found;
  }

  // ---------- index ----------
  function buildIndex(resources) {
    const chunks = [];
    for (const r of resources) {
      const m = r.meta;
      if (m.representation === 'link_only' || m.representation === 'metadata_only') {
        chunks.push({ id: `${m.id}-record`, rid: m.id, unit: 'record', number: 0, title: '', text: m.description || '', captions: [], meta: m, record: true });
        continue;
      }
      for (const u of r.units) chunks.push({ id: `${m.id}-${u.unit[0]}${String(u.number).padStart(2, '0')}`, rid: m.id, ...u, meta: m });
    }
    for (const c of chunks) {
      const title = c.meta.title_zh || c.meta.title_en || '';
      const body = [c.text, ...c.captions].join('\n');
      const linked = linkConcepts(`${c.title}\n${body}`);
      c.concepts = [...new Set(linked.map((x) => x.concept))];
      if (c.record) c.concepts = [...new Set([...c.concepts, ...(c.meta.concept_ids || [])])];
      const aliasText = c.concepts.map((id) => { const k = conceptById[id]; return [k.label_zh, k.label_en, ...k.aliases_zh, ...k.aliases_en].join(' '); }).join(' ');
      c.lang = c.meta.lang === 'mixed' ? 'mixed' : (c.record ? c.meta.lang : detectLang(`${c.title} ${c.text}`) === 'en' && c.meta.lang !== 'zh-Hant' ? 'en' : c.meta.lang);
      c.has_math = /\$[^$]+\$/.test(c.text);
      const toks = [...tokenize(`${title} ${title} ${c.title} ${c.title}`), ...tokenize(body), ...tokenize(aliasText)];
      c.tf = new Map();
      for (const t of toks) c.tf.set(t, (c.tf.get(t) || 0) + 1);
      c.len = toks.length;
      c.bodyTokens = new Set(tokenize(`${c.title}\n${body}`));
      const course = courseById[c.meta.course_id];
      c.course = course || null;
      c.unitRec = course ? unitById[course.unit_id] : (c.meta.unit_scope ? unitById[c.meta.unit_scope] || null : null);
      c.college = c.unitRec && c.unitRec.college_id ? collegeById[c.unitRec.college_id] : null;
    }
    const df = new Map();
    for (const c of chunks) for (const t of c.tf.keys()) df.set(t, (df.get(t) || 0) + 1);
    const N = chunks.length;
    const avgdl = chunks.reduce((s, c) => s + c.len, 0) / N;
    // Metadata-only and link-only records are a few lines long; give them the average length so BM25's
    // length normalization does not lift them above full passages.
    for (const c of chunks) if (c.record) c.len = Math.max(c.len, avgdl);
    const idf = (t) => Math.log(1 + (N - (df.get(t) || 0) + 0.5) / ((df.get(t) || 0) + 0.5));
    return { chunks, df, N, avgdl, idf };
  }

  // ---------- query understanding ----------
  const CUES = {
    type: [
      [/(slides?|投影片|講義)/, 'slides'], [/(notes?(?![a-z])|筆記)/, 'note'], [/(exercises?|practice set|習題|練習|problems)/, 'exercises'], [/((?<![a-z])lab(?![a-z])|實驗)/, 'lab'],
    ],
    derivation: /(derivations?|derive|推導|proof)/,
    langZh: /(chinese|中文)/, langEn: /(english|英文)/,
    semester: /(?<!\d)(1\d\d-[12])(?!\d)/,
    intro: /(introductory|(?<![a-z])intro(?![a-z])|入門|基礎)/,
  };
  const QUERY_NOISE = new Set(['find', 'material', 'resource', 'related', 'explaining', 'explain', 'explained', 'lecture', 'query', 'language', 'chinese', 'english', 'introductory', 'intro', 'slide', 'note', 'exercise', 'lab', 'mathematical', 'show', 'want', 'need', 'help', 'get', 'make', 'look', 'something',
    '投影片', '講義', '筆記', '練習', '習題', '實驗', '中文', '英文', '入門', '基礎', '資料', '資源', '相關', '找到', '想要', '有沒有']);
  function understand(q, exclude = []) {
    const nq = normalize(q);
    const concepts = [];
    // exclude: concepts the user removed from the 理解為 chips (P0-02); they are not linked or expanded
    for (const l of linkConcepts(q)) if (!concepts.includes(l.concept) && !exclude.includes(l.concept)) concepts.push(l.concept);
    const types = [];
    for (const [re, t] of CUES.type) if (re.test(nq) && !types.includes(t)) types.push(t);
    const derivation = CUES.derivation.test(nq);
    const lang = CUES.langZh.test(nq) ? 'zh-Hant' : CUES.langEn.test(nq) ? 'en' : null;
    const semester = (nq.match(CUES.semester) || [])[1] || null;
    const intro = CUES.intro.test(nq);
    const qlang = detectLang(q);
    // query terms (weight 1) without cue words; expansion terms (weight 0.6)
    const terms = new Map();
    for (const t of tokenize(q)) {
      if (QUERY_NOISE.has(t)) continue;
      if (isCJKToken(t) && t.length === 2 && [...QUERY_NOISE].some((n) => isCJKToken(n) && n === t)) continue;
      terms.set(t, 1);
    }
    const expansions = [];
    if (derivation) for (const a of ['推導', 'derivation']) { expansions.push(a); for (const t of tokenize(a)) if (!terms.has(t)) terms.set(t, 0.6); }
    for (const id of concepts) {
      const k = conceptById[id];
      for (const a of [k.label_zh, k.label_en, ...k.aliases_zh, ...k.aliases_en]) {
        expansions.push(a);
        for (const t of tokenize(a)) if (!terms.has(t)) terms.set(t, 0.6);
      }
    }
    return { q, qlang, concepts, types, derivation, lang, semester, intro, terms, expansions };
  }

  // ---------- search ----------
  function scopes(persona) {
    const p = personas[persona];
    if (!p || p.roles.includes('guest')) return { pub: true, internal: false, enrolled: [] };
    return { pub: true, internal: true, enrolled: p.enrolled || [] };
  }
  function allowed(meta, sc) {
    if (meta.access === 'public') return true;
    if (meta.access === 'dyu_internal') return sc.internal;
    if (meta.access === 'course_restricted') return sc.enrolled.includes(meta.access_course_id || meta.course_id);
    return false; // private
  }
  function search(index, query, { persona = 'P-LIN', filters = {}, k1 = 1.2, b = 0.75, dense = null, tau = null, exclude = [] } = {}) {
    const u = understand(query, exclude);
    const sc = scopes(persona);
    const lang = filters.lang ?? u.lang;
    const semester = filters.semester ?? u.semester;
    const type = filters.type ?? null;
    const qTerms = [...u.terms.entries()];
    const scored = [];
    const stubs = new Map();
    for (const c of index.chunks) {
      if (!allowed(c.meta, sc)) {
        // restricted: metadata-only stub for signed-in personas when the title or concepts match
        if (c.meta.access === 'course_restricted' && sc.internal) {
          const titleHit = tokenize(c.meta.title_zh || '').some((t) => u.terms.get(t) === 1) || (c.meta.concept_ids || []).some((x) => u.concepts.includes(x));
          if (titleHit) stubs.set(c.rid, c.meta);
        }
        continue; // never scored
      }
      if (lang && c.meta.lang !== lang) continue;
      if (semester && c.meta.semester !== semester) continue;
      if (type && c.meta.type !== type) continue;
      let s = 0;
      const contrib = [];
      for (const [t, w] of qTerms) {
        const tf = c.tf.get(t);
        if (!tf) continue;
        const part = w * index.idf(t) * (tf * (k1 + 1)) / (tf + k1 * (1 - b + (b * c.len) / index.avgdl));
        s += part;
        contrib.push([t, part, w]);
      }
      if (s <= 0) continue;
      const boosts = [];
      const conceptHit = c.concepts.filter((x) => u.concepts.includes(x));
      if (conceptHit.length) { s *= 1.15; boosts.push('concept'); }
      if (u.types.includes(c.meta.type)) { s *= 1.1; boosts.push('type'); }
      if (u.derivation && c.has_math) { s *= 1.1; boosts.push('derivation'); }
      if (u.intro && ((c.course && c.course.year_level === 1) || conceptHit.some((x) => conceptById[x].level === 'intro'))) { s *= 1.1; boosts.push('intro'); }
      scored.push({ c, s, contrib, conceptHit, boosts });
    }
    scored.sort((a, b) => b.s - a.s);
    // Hybrid mode (AI_ARCHITECTURE.md §5): BM25 top 50 and dense top 50, reciprocal-rank fusion with k = 60,
    // then the same boosts. Dense similarity is the dot product of L2-normalized e5 vectors.
    if (dense && dense.qv) {
      const lexRank = new Map(scored.slice(0, 50).map((x, i) => [x.c.id, i + 1]));
      const sims = [];
      for (const c of index.chunks) {
        if (!allowed(c.meta, sc)) continue;
        if (lang && c.meta.lang !== lang) continue;
        if (semester && c.meta.semester !== semester) continue;
        if (type && c.meta.type !== type) continue;
        const v = dense.pv[c.id]; if (!v) continue;
        let d = 0; for (let i = 0; i < v.length; i++) d += v[i] * dense.qv[i];
        sims.push([c, d]);
      }
      sims.sort((a, b) => b[1] - a[1]);
      const denRank = new Map(sims.slice(0, 50).map(([c], i) => [c.id, i + 1]));
      const simOf = new Map(sims.map(([c, d]) => [c.id, d]));
      const byId = new Map(scored.map((x) => [x.c.id, x]));
      const fused = [];
      for (const id of new Set([...lexRank.keys(), ...denRank.keys()])) {
        const x = byId.get(id) || (() => { const c = index.chunks.find((k) => k.id === id); return { c, s: 0, contrib: [], conceptHit: c.concepts.filter((k) => u.concepts.includes(k)), boosts: [] }; })();
        let f = (lexRank.has(id) ? 1 / (60 + lexRank.get(id)) : 0) + (denRank.has(id) ? 1 / (60 + denRank.get(id)) : 0);
        const boosts = [];
        if (x.conceptHit.length) { f *= 1.15; boosts.push('concept'); }
        if (u.types.includes(x.c.meta.type)) { f *= 1.1; boosts.push('type'); }
        if (u.derivation && x.c.has_math) { f *= 1.1; boosts.push('derivation'); }
        if (u.intro && ((x.c.course && x.c.course.year_level === 1) || x.conceptHit.some((k) => conceptById[k].level === 'intro'))) { f *= 1.1; boosts.push('intro'); }
        fused.push({ ...x, s: f, boosts, lex: lexRank.get(id) || null, den: denRank.get(id) || null, sim: simOf.get(id) ?? null });
      }
      fused.sort((a, b) => b.s - a.s);
      scored.length = 0; scored.push(...fused);
    }
    // diversity: at most 2 passages per resource in the top 10
    const top = [];
    const perRes = new Map();
    for (const x of scored) {
      const n = perRes.get(x.c.rid) || 0;
      if (top.length < 10 && n >= 2) continue;
      perRes.set(x.c.rid, n + 1);
      top.push(x);
      if (top.length >= 50) break;
    }
    // evidence gate (keyword + concept mode): best hit needs a linked concept or ≥ 50% of the query's IDF mass
    const qWords = [...new Set(words(query))].filter((w) => !QUERY_NOISE.has(w));
    const wMass = qWords.reduce((s, w) => s + index.idf(w), 0) || 1;
    const coverage = (x) => qWords.filter((w) => contains(`${x.c.meta.title_zh || ''} ${x.c.title} ${x.c.text} ${x.c.captions.join(' ')}`, w)).reduce((s, w) => s + index.idf(w), 0) / wMass;
    const best = top[0];
    // Hybrid mode adds the dense condition: a result without concept or term evidence passes only if its similarity ≥ τ.
    const gateOk = !!best && (best.conceptHit.length > 0 || coverage(best) >= 0.5 || (tau != null && best.sim != null && best.sim >= tau));
    // resource-grouped view. A resource is listed only if one of its passages can show why it matched:
    // a linked query concept, a query word (word level, not an index bigram), or, in hybrid mode, similarity ≥ τ.
    // Passages that rank only through bigram overlap of expansion aliases (物理 in 物理氣相沉積 vs 半導體物理) are not listed.
    const parts = new Set(u.concepts.flatMap((k) => partsOf[k] || []));
    for (const x of scored) x.partHit = x.conceptHit.length ? [] : x.c.concepts.filter((k) => parts.has(k));
    const shows = (x) => x.conceptHit.length > 0 || x.partHit.length > 0 || qWords.some((w) => contains(`${x.c.meta.title_zh || ''} ${x.c.title} ${x.c.text} ${x.c.captions.join(' ')}`, w)) || (tau != null && x.sim != null && x.sim >= tau);
    const groups = [];
    const seen = new Map();
    const listed = []; // every passage that can show why it matched, in rank order (the 依段落 view)
    let unlisted = 0;
    for (const x of scored) {
      if (!shows(x)) { unlisted += 1; continue; }
      listed.push(x);
      if (!seen.has(x.c.rid)) { seen.set(x.c.rid, { best: x, count: 0 }); groups.push(seen.get(x.c.rid)); }
      seen.get(x.c.rid).count += 1;
    }
    return { u, persona, filters: { lang, semester, type }, top, groups, listed, unlisted, gateOk, coverage: best ? coverage(best) : 0, stubs: [...stubs.values()], qWords };
  }

  // ---------- why it matched ----------
  function why(x, u) {
    const terms = x.contrib.filter(([, , w]) => w === 1).sort((a, b) => b[1] - a[1]).map(([t]) => t);
    // show people words, not index bigrams: a CJK term is shown only if it is a segmenter word of the query
    const qwords = new Set(words(u.q));
    const covered = (t) => x.conceptHit.some((id) => { const k = conceptById[id]; return k.label_zh.includes(t) || [k.label_en, ...k.aliases_en].some((a) => a.toLowerCase() === t); });
    const shown = terms.filter((t) => (!isCJKToken(t) || qwords.has(t)) && !covered(t));
    return {
      sim: x.sim != null ? Math.round(x.sim * 1000) / 1000 : null, // hybrid only: shown as the meaning meter
      concepts: x.conceptHit.map((id) => `${conceptById[id].label_zh} (${conceptById[id].label_en})`),
      parts: (x.partHit || []).map((id) => `${conceptById[id].label_zh} (${conceptById[id].label_en})`),
      terms: shown.slice(0, 4),
      crossLang: u.qlang !== x.c.lang && x.c.lang !== 'mixed',
      boosts: x.boosts,
    };
  }

  // ---------- extractive source excerpts (Mode A, without embeddings) ----------
  function sentences(text, lang) {
    const plain = text.replace(/^\s*[-*]\s+/gm, '').replace(/^#+\s+/gm, '');
    const parts = [];
    for (const line of plain.split(/\n+/)) {
      const l = line.trim();
      if (!l) continue;
      const segs = lang === 'en' ? l.split(/(?<=[.!?])\s+(?=[A-Z$])/) : l.split(/(?<=[。！？])/);
      for (const s of segs) if (s.trim()) parts.push(s.trim());
    }
    return parts;
  }
  function excerpts(index, res, { max = 4 } = {}) {
    const u = res.u;
    const pool = res.top.slice(0, 6);
    const cands = [];
    const units = [...res.qWords.map((w) => ({ w, weight: 1, idf: index.idf(w) })),
      ...[...new Set(u.expansions)].map((a) => ({ w: a, weight: 0.6, idf: Math.max(0.5, ...tokenize(a).map((t) => index.idf(t))) }))];
    const wMass = res.qWords.reduce((s, w) => s + index.idf(w), 0) || 1;
    for (const x of pool) {
      for (const s of sentences(x.c.text, x.c.lang === 'en' ? 'en' : 'zh')) {
        const sp = s.replace(/\$[^$]+\$/g, ' ');
        const long = x.c.lang === 'en' ? sp.split(/\s+/).length >= 6 : [...sp.replace(/[\sA-Za-z0-9.,]/g, '')].length >= 12;
        if (!long) continue;
        let score = 0; let distinct = 0; const hit = new Set();
        for (const { w, weight, idf } of units) {
          if (hit.has(w)) continue;
          if (contains(s, w)) { score += weight * idf; distinct += 1; hit.add(w); }
        }
        if (distinct >= 2 && score / wMass >= 0.35) cands.push({ rid: x.c.rid, ref: `${x.c.unit} ${x.c.number}`, text: s, score, chunk: x.c.id, matched: [...hit] });
      }
    }
    cands.sort((a, b) => b.score - a.score);
    const picked = [];
    const perSrc = new Map();
    for (const c of cands) { // first pass: best sentence of each source
      if (picked.length >= max) break;
      if (!perSrc.has(c.rid)) { picked.push(c); perSrc.set(c.rid, 1); }
    }
    for (const c of cands) { // second pass: fill, at most 2 per source
      if (picked.length >= max) break;
      if (picked.includes(c)) continue;
      if ((perSrc.get(c.rid) || 0) >= 2) continue;
      picked.push(c); perSrc.set(c.rid, (perSrc.get(c.rid) || 0) + 1);
    }
    picked.sort((a, b) => b.score - a.score);
    const show = res.gateOk && picked.length >= 2;
    return { show, sentences: show ? picked : [], candidates: cands.length };
  }


  return { atlas, personas, meta: { conceptById, courseById, unitById, collegeById }, linkConcepts, buildIndex, understand, search, why, excerpts, allowedFor: (meta, persona) => allowed(meta, scopes(persona)) };
}
