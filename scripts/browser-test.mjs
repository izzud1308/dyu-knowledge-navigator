// Browser test of the real app with the real worker (CLAUDE.md rule 8b). Uses an installed Chrome through playwright-core.
// Phases: cold (first visit: download, verify, load, re-rank), queries (embeds every test query in the worker and saves
// eval/vectors-browser.json for τ calibration), warm (second visit from the cache), mobile (390 × 844, touch, 4× CPU
// throttling on the page), fallback (model host blocked), integrity (a corrupted file is refused), off (switch on).
// Usage: node scripts/browser-test.mjs --url http://localhost:4173/ [--phases cold,queries,warm,mobile,fallback,integrity,off]
//        CHROME=/path/to/chrome; PROXY=http://host:port if the machine needs a proxy.
import { pageText } from '../src/ai/semantic.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const BASE = opt('--url', 'http://localhost:4173/');
const PHASES = opt('--phases', 'consent,cold,queries,warm,mobile,fallback,integrity,off').split(',');
const OUT = path.join(ROOT, opt('--out', 'eval/browser-test.json'));
const proxy = process.env.PROXY || process.env.HTTPS_PROXY || '';
const exe = process.env.CHROME || (fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);
const Q24 = '照片太暗、對比度很低，怎麼讓細節變清楚？';
const zh = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/i18n/zh-TW.json'), 'utf8'));
const result = { date: new Date().toISOString(), url: BASE, chrome: null, machine: { cpus: (await import('node:os')).cpus().length, platform: process.platform }, phases: {} };
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

// --md-only: rewrite eval/browser-test.md from the saved JSON without running the browser
if (args.includes('--md-only')) { writeMd(JSON.parse(fs.readFileSync(OUT, 'utf8'))); process.exit(0); }
function writeMd(r) {
  const P = r.phases; const s = (ms) => (ms == null ? '—' : `${(ms / 1000).toFixed(1)} s`); const L = [];
  L.push(`# Browser test (${r.date.slice(0, 10)})`, '', `Written by scripts/browser-test.mjs. Chrome ${r.chrome}, headless, on a ${r.machine.cpus}-CPU ${r.machine.platform} build machine without a GPU, served by \`vite preview\` (production build). Timings depend on the machine and the network; they show the sequence, not phone or classroom performance.`, '');
  if (P.consent) L.push('## First visit without consent (D-71)', '', `Before consent: status ${P.consent.before.status}, mode 「${P.consent.before.mode}」, consent card shown: ${P.consent.before.card > 0 ? 'yes' : 'no'}, requests to Hugging Face: ${P.consent.before.hfResponses}. After 「${zh['sem.consent.accept']}」: ${P.consent.afterAccept.status} in ${s(P.consent.afterAccept.ms)}.`, '');
  if (P.cold) L.push('## First visit (empty cache)', '', '| Step | Result |', '| --- | --- |',
    `| Keyword + concept results on screen | ${s(P.cold.firstResultsMs)} after navigation; mode: ${P.cold.firstMode.replace(/\n/g, ' ')} |`,
    `| Model files downloaded and checked | ${(P.cold.timings?.downloaded / 1e6).toFixed(1)} MB in ${s(P.cold.timings?.downloadMs)} (sha256 and size of each file) |`,
    `| Model loaded / warm-up | ${s(P.cold.timings?.loadMs)} / ${s(P.cold.timings?.warmupMs)} (${P.cold.timings?.threads} thread: no cross-origin isolation on a static host) |`,
    `| List re-ranked once, mode 混合檢索 | ${s(P.cold.rerankMs)} after navigation |`,
    `| Top rows before → after | ${P.cold.firstRows.join(', ')} → ${P.cold.rowsAfter.join(', ')} |`,
    `| Hosts contacted | ${P.cold.hosts.join(', ')} |`,
    `| Renderer memory (RSS, page + worker) | ${P.cold.rendererRssMB.beforeModel} MB before the model, ${P.cold.rendererRssMB.afterModel} MB after |`, '');
  if (P.queries) L.push('## Query embedding in the worker', '', `${P.queries.count} test queries, one per call: median ${P.queries.embedMs.median} ms, 90th percentile ${P.queries.embedMs.p90} ms, max ${P.queries.embedMs.max} ms. Vectors saved to eval/vectors-browser.json for the τ calibration (eval/browser-calibration.md).`, '',
    '| Demo query | Mode | Top rows (similarity) | Source excerpts |', '| --- | --- | --- | --- |',
    ...Object.entries(P.queries.demo).map(([k, v]) => `| ${k} | ${v.mode} | ${v.rows.map((x) => `${x.rid} ${x.unit[0]}${x.n} (${x.sim})`).join(', ')} | ${v.evidence.map((e) => `${e.rid} ${e.ref}`).join('; ') || 'not shown (gate or fewer than 2 sentences)'} |`), '');
  if (P.warm) L.push('## Second visit (model from the browser cache)', '', `Results on screen ${s(P.warm.firstResultsMs)}; model ready and list re-ranked ${s(P.warm.rerankMs)} after reload (load ${s(P.warm.timings?.loadMs)}, warm-up ${s(P.warm.timings?.warmupMs)}). Requests to Hugging Face during the reload: ${P.warm.hfResponsesDuringReload}. Renderer memory: ${P.warm.rendererRssMB} MB.`, '');
  if (P.mobile) L.push('## Phone layout (emulated)', '', `${P.mobile.note} 390 × 844 (measured against 390 px): horizontal overflow ${P.mobile.horizontalOverflowPx} px on Search, ${P.mobile.homeOverflowPx ?? "—"} px on Home; first results ${s(P.mobile.firstResultsMs)}; a keyword search on the 4× slower main thread took ${P.mobile.lexicalSearchMs} ms; final mode: ${P.mobile.mode}. Screenshots: qa/ (not committed).`, '');
  if (P.fallback) L.push('## Model host blocked', '', `Status ${P.fallback.status} (${P.fallback.error?.code}); mode reads 「${P.fallback.mode}」 (expected 「${P.fallback.expected}」); results still shown: ${P.fallback.rows.join(', ')}. About, row 1: ${P.fallback.aboutRow1.replace(/\t/g, ' · ')}.`, '');
  if (P.integrity) L.push('## Corrupted model file', '', `tokenizer.json served with the right size and wrong bytes: status ${P.integrity.status}, ${P.integrity.error?.message}. Files in the cache afterwards: ${P.integrity.cachedFiles.join(', ')} (the bad file was not stored). Mode: 「${P.integrity.mode}」.`, '');
  if (P.off) L.push('## 只用關鍵字＋概念 switched on', '', `Status ${P.off.status}; mode 「${P.off.mode}」; requests to Hugging Face: ${P.off.hfResponses}.`, '');
  fs.writeFileSync(OUT.replace(/\.json$/, '.md'), L.join('\n'));
}

const browser = await chromium.launch({ executablePath: exe, channel: exe ? undefined : 'chrome', headless: true, args: proxy ? [`--proxy-server=${proxy}`] : [] });
result.chrome = browser.version();
const rendererRssMB = () => {
  if (process.platform !== 'linux') return null;
  try { return Math.round(execSync("ps -eo rss,args | grep -E 'chrom.*--type=renderer' | grep -v grep | awk '{s+=$1} END {print s}'").toString().trim() / 1024); } catch { return null; }
};
// Most phases start as a user who has already allowed the model download (D-71); the consent phase starts fresh.
const CONSENTED = () => localStorage.setItem('dyu-nav-settings', JSON.stringify({ state: { ui: 'zh', persona: 'P-CHEN', lexicalOnly: false, reduceMotion: false, semanticConsent: true }, version: 1 }));
async function open(ctxOpts = {}, init = CONSENTED) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, ...ctxOpts });
  if (init) await ctx.addInitScript(init);
  const page = await ctx.newPage();
  const net = { hf: 0, hfBytes: 0, hosts: new Set(), errors: [] };
  const onResp = (r) => { const u = new URL(r.url()); net.hosts.add(u.host); if (/hf\.co|huggingface/.test(u.host)) { net.hf += 1; net.hfBytes += Number(r.headers()['content-length'] || 0); } };
  page.on('response', onResp); ctx.on('response', onResp);
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') net.errors.push(m.text().slice(0, 200)); });
  page.on('worker', (w) => w.on('console', (m) => { if (m.type() === 'error') net.errors.push(`[worker] ${m.text().slice(0, 200)}`); }));
  return { ctx, page, net };
}
const state = (page) => page.evaluate(() => window.__navTest?.state());
const modeText = (page) => page.locator('.nv-mode').first().innerText().catch(() => '');
const topRows = (page) => page.$$eval('.nv-result[data-rid]', (els) => els.slice(0, 6).map((e) => `${e.dataset.rid} ${e.querySelector('.nv-ref__num')?.textContent || ''}`));
async function waitModel(page, timeoutS = 900) {
  const samples = []; const t0 = Date.now();
  for (;;) {
    const s = await state(page);
    if (s) samples.push([Math.round((Date.now() - t0) / 100) / 10, s.model.loaded]);
    if (s && (s.model.status === 'ready' || s.model.status === 'failed' || s.model.status === 'off')) return { s, ms: Date.now() - t0, samples };
    if (Date.now() - t0 > timeoutS * 1000) return { s, ms: Date.now() - t0, samples, timeout: true };
    await page.waitForTimeout(250);
  }
}

if (PHASES.includes('consent')) {
  log('consent: first visit without consent (D-71)');
  const { ctx, page, net } = await open({}, null);
  await page.goto(`${BASE}#/search?q=${encodeURIComponent(Q24)}`);
  await page.waitForSelector('.nv-result[data-rid]', { timeout: 30000 });
  await page.waitForTimeout(4000);
  const before = { status: (await state(page)).model.status, hfResponses: net.hf, mode: await modeText(page), card: await page.locator('[role=region]').filter({ hasText: zh['sem.consent.title'] }).count() };
  await page.getByRole('button', { name: zh['sem.consent.accept'] }).click();
  const w = await waitModel(page);
  result.phases.consent = { before, afterAccept: { status: w.s.model.status, ms: w.ms, hfResponses: net.hf } };
  log('consent', JSON.stringify(result.phases.consent));
  await ctx.close();
}

if (PHASES.includes('cold')) {
  log('cold: first visit, empty cache');
  const { ctx, page, net } = await open();
  const t0 = Date.now();
  await page.goto(`${BASE}#/search?q=${encodeURIComponent(Q24)}`);
  await page.waitForSelector('.nv-result[data-rid]', { timeout: 30000 });
  const tFirst = Date.now() - t0;
  const firstMode = await modeText(page); const firstRows = await topRows(page);
  const rssBefore = rendererRssMB();
  const w = await waitModel(page);
  const tReady = Date.now() - t0;
  let tRerank = null;
  for (let i = 0; i < 40; i++) { if ((await modeText(page)).includes(zh['mode.hybrid'])) { tRerank = Date.now() - t0; break; } await page.waitForTimeout(100); }
  await page.waitForTimeout(400);
  const after = await topRows(page); const st = await state(page);
  result.phases.cold = { firstResultsMs: tFirst, firstMode, firstRows, modelReadyMs: tReady, rerankMs: tRerank, modeAfter: await modeText(page), rowsAfter: after,
    timings: st.model.timings, dataTimings: st.dataTimings, error: st.model.error, hfResponses: net.hf, hosts: [...net.hosts], rendererRssMB: { beforeModel: rssBefore, afterModel: rendererRssMB() },
    progressSamples: w.samples.filter((_, i) => i % 8 === 0).slice(0, 60), console: net.errors.slice(0, 10) };
  log('cold', JSON.stringify({ tFirst, tReady, tRerank, timings: st.model.timings, err: st.model.error }));

  if (PHASES.includes('queries') && st.model.status === 'ready') {
    log('queries: embedding every test query in the worker');
    const qs = JSON.parse(fs.readFileSync(path.join(ROOT, 'harness/queries.json'), 'utf8')).map((q) => q.query);
    const extra = ['how do diffusion models work', 'What is the difference between PVD and CVD?', Q24];
    const uniq = [...new Set([...qs, ...extra])];
    const queries = {}; const ms = [];
    for (const q of uniq) { const r = await page.evaluate((x) => window.__navTest.embed(x), q); queries[q] = r.vec; ms.push(r.ms); }
    // committed, compact: eval/browser-query-vectors.json (float32 in base64); scripts/assemble-vectors.mjs then rebuilds
    // eval/vectors-browser.json (passages from public/data/vectors.bin) for the harness and the tests
    const meta = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/data/vectors.meta.json'), 'utf8'));
    const b64 = Object.fromEntries(Object.entries(queries).map(([q, v]) => [q, Buffer.from(Float32Array.from(v).buffer).toString('base64')]));
    fs.writeFileSync(path.join(ROOT, 'eval/browser-query-vectors.json'), JSON.stringify({ model: meta.model, revision: meta.revision, dtype: meta.dtype, dims: meta.dims, source: `the app's embedding worker in Chrome ${result.chrome}, one query per call, ${result.date.slice(0, 10)}`, note: 'Float32 vectors in base64. Rebuild with scripts/browser-test.mjs (queries phase).', queries: b64 }));
    execSync('node scripts/assemble-vectors.mjs', { cwd: ROOT });
    // Held-out set (eval/heldout.json, D-77): embedded the same way but saved separately; never used for tuning.
    const held = [...new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'eval/heldout.json'), 'utf8')).queries.map((q) => q.query))];
    const hv = {};
    for (const q of held) { const r = await page.evaluate((x) => window.__navTest.embed(x), q); hv[q] = Buffer.from(Float32Array.from(r.vec).buffer).toString('base64'); }
    fs.writeFileSync(path.join(ROOT, 'eval/heldout-query-vectors.json'), JSON.stringify({ model: meta.model, revision: meta.revision, dtype: meta.dtype, dims: meta.dims, source: `the app's embedding worker in Chrome ${result.chrome}, one query per call, ${result.date.slice(0, 10)}`, note: 'Held-out questions only (eval/heldout.json). Float32 vectors in base64. Never used to tune τ, boosts or the glossary. Rebuild with scripts/browser-test.mjs (queries phase).', queries: hv }));
    // AI evaluation fixtures (eval/ai/, D-78): embedded as passages, the way a contribution's pages are, for the
    // browser-parity check in harness/ai-eval.mjs. Test inputs only; never used to choose a threshold.
    const fx = ['everyday', 'offtopic'].flatMap((f) => JSON.parse(fs.readFileSync(path.join(ROOT, `eval/ai/${f}.json`), 'utf8')).fixtures);
    const fxIds = []; const fxVec = []; const fxMs = [];
    for (const x of fx) { const r = await page.evaluate((s) => window.__navTest.embedPassage(s), pageText(x.title || '', { title: '', text: x.text })); fxIds.push(x.id); fxVec.push(Buffer.from(Float32Array.from(r.vec).buffer).toString('base64')); fxMs.push(r.ms); }
    fs.writeFileSync(path.join(ROOT, 'eval/ai/fixture-vectors-browser.json'), JSON.stringify({ model: meta.model, revision: meta.revision, note: `The app's embedding worker in Chrome ${result.chrome}, one text per call (scripts/browser-test.mjs).`, timing: { per_text_ms_median: Math.round(fxMs.sort((a, b) => a - b)[fxMs.length >> 1]), texts: fxMs.length }, ids: fxIds, vectors: fxVec }) + '\n');
    log('fixtures', fxIds.length, 'median ms', Math.round(fxMs[fxMs.length >> 1]));
    ms.sort((a, b) => a - b);
    // one full search per demo query through the real page code
    const demo = {};
    for (const [id, q, p] of [['Q24', Q24, 'P-CHEN'], ['Q25', 'What is the difference between PVD and CVD?', 'P-LINH'], ['E-ACC1', '公司付了這個月的水電費，帳要怎麼記？', 'P-CHEN'], ['E-DATA1', '怎麼找出帳上金額異常的交易？', 'P-CHEN']]) {
      demo[id] = await page.evaluate(([x, y]) => window.__navTest.search(x, y, true), [q, p]);
    }
    result.phases.queries = { count: uniq.length, embedMs: { median: Math.round(ms[ms.length >> 1]), p90: Math.round(ms[Math.floor(ms.length * 0.9)]), max: Math.round(ms[ms.length - 1]) }, demo };
    log('queries', uniq.length, 'median ms', result.phases.queries.embedMs.median);
  }

  if (PHASES.includes('warm')) {
    log('warm: reload, model from the browser cache');
    net.hf = 0; net.hfBytes = 0;
    const t1 = Date.now();
    await page.reload();
    await page.waitForSelector('.nv-result[data-rid]', { timeout: 30000 });
    const tFirst2 = Date.now() - t1;
    const w2 = await waitModel(page);
    let tRerank2 = null;
    for (let i = 0; i < 40; i++) { if ((await modeText(page)).includes(zh['mode.hybrid'])) { tRerank2 = Date.now() - t1; break; } await page.waitForTimeout(100); }
    const s2 = await state(page);
    result.phases.warm = { firstResultsMs: tFirst2, modelReadyMs: Date.now() - t1 - (tRerank2 ? Date.now() - t1 - tRerank2 : 0), readyAfterMs: w2.ms + tFirst2, rerankMs: tRerank2, timings: s2.model.timings, hfResponsesDuringReload: net.hf, rendererRssMB: rendererRssMB(), rows: await topRows(page) };
    log('warm', JSON.stringify(result.phases.warm));
  }
  await ctx.close();
}

if (PHASES.includes('mobile')) {
  log('mobile: 390 × 844, touch, 4× CPU throttling on the page');
  const { ctx, page } = await open({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36' });
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const t0 = Date.now();
  await page.goto(`${BASE}#/search?q=${encodeURIComponent(Q24)}`);
  await page.waitForSelector('.nv-result[data-rid]', { timeout: 60000 });
  const tFirst = Date.now() - t0;
  fs.mkdirSync(path.join(ROOT, 'qa'), { recursive: true });
  await page.screenshot({ path: path.join(ROOT, 'qa/mobile-search-lexical.png') });
  // Against the requested 390 px: phone emulation widens window.innerWidth to the content (D-76).
  const overflow = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - 390);
  await page.goto(`${BASE}#/`); await page.waitForTimeout(1500);
  const homeOverflow = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - 390);
  await page.goto(`${BASE}#/search?q=${encodeURIComponent(Q24)}`); await page.waitForSelector('.nv-result[data-rid]', { timeout: 60000 });
  const w = await waitModel(page);
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(ROOT, 'qa/mobile-search-hybrid.png') });
  const lex = await page.evaluate(async (q) => { const t = performance.now(); await window.__navTest.search(q, 'P-CHEN', false); return performance.now() - t; }, Q24);
  result.phases.mobile = { note: 'Emulated: layout, touch and 4× slower main thread. The worker is not throttled, so model timings here are not phone timings.', firstResultsMs: tFirst, horizontalOverflowPx: overflow, homeOverflowPx: homeOverflow, lexicalSearchMs: Math.round(lex), model: w.s.model.status, modelReadyMs: w.ms, mode: await modeText(page), rows: await topRows(page) };
  log('mobile', JSON.stringify(result.phases.mobile));
  await ctx.close();
}

if (PHASES.includes('fallback')) {
  log('fallback: model host blocked');
  const { ctx, page } = await open();
  await ctx.route(/huggingface\.co|hf\.co/, (r) => r.abort());
  await page.goto(`${BASE}#/search?q=${encodeURIComponent(Q24)}`);
  await page.waitForSelector('.nv-result[data-rid]', { timeout: 30000 });
  const w = await waitModel(page, 60);
  await page.waitForTimeout(300);
  result.phases.fallback = { status: w.s.model.status, error: w.s.model.error, mode: await modeText(page), expected: zh['mode.failed'], rows: await topRows(page) };
  await page.goto(`${BASE}#/about`); await page.waitForTimeout(300);
  result.phases.fallback.aboutRow1 = await page.locator('tbody tr').first().innerText();
  log('fallback', JSON.stringify(result.phases.fallback));
  await ctx.close();
}

if (PHASES.includes('integrity')) {
  log('integrity: tokenizer.json replaced by wrong bytes of the right size');
  const { ctx, page } = await open();
  // a file of the right size with the wrong bytes (served locally, so the test needs no network for this file)
  await ctx.route(/tokenizer\.json$/, (r) => r.fulfill({ status: 200, body: Buffer.alloc(17082730, 32), headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' } }));
  await page.goto(`${BASE}#/search?q=${encodeURIComponent(Q24)}`);
  const w = await waitModel(page, 300);
  const cached = await page.evaluate(async () => (await (await caches.open('transformers-cache')).keys()).map((k) => k.url.split('/').pop()));
  result.phases.integrity = { status: w.s.model.status, error: w.s.model.error, cachedFiles: cached, mode: await modeText(page) };
  log('integrity', JSON.stringify(result.phases.integrity));
  await ctx.close();
}

if (PHASES.includes('off')) {
  log('off: 只用關鍵字＋概念 switched on');
  const { ctx, page, net } = await open({}, () => localStorage.setItem('dyu-nav-settings', JSON.stringify({ state: { ui: 'zh', persona: 'P-CHEN', lexicalOnly: true, reduceMotion: false, semanticConsent: true }, version: 1 })));
  await page.goto(`${BASE}#/search?q=${encodeURIComponent(Q24)}`);
  await page.waitForSelector('.nv-result[data-rid]', { timeout: 30000 });
  await page.waitForTimeout(3000);
  result.phases.off = { status: (await state(page)).model.status, mode: await modeText(page), expected: zh['mode.off'], hfResponses: net.hf };
  log('off', JSON.stringify(result.phases.off));
  await ctx.close();
}

await browser.close();
fs.writeFileSync(OUT, JSON.stringify(result, null, 1));
writeMd(result);
log('saved', path.relative(ROOT, OUT));
