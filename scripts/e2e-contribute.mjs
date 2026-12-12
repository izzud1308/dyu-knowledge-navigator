// End-to-end test of the contribution demo (P0-08, P0-09, UI_SPEC.md §9–10) in a real browser:
// 陳同學 shares the R38 sample PDF → reviewer approves → the note is found by search (Q23, Q24).
// Usage: node scripts/e2e-contribute.mjs [--url http://localhost:4173/] [--hybrid]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const BASE = (args.indexOf('--url') >= 0 ? args[args.indexOf('--url') + 1] : 'http://localhost:4173/');
const hybrid = args.includes('--hybrid');
const zh = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/i18n/zh-TW.json'), 'utf8'));
const exe = process.env.CHROME || (fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);
const proxy = process.env.PROXY || process.env.HTTPS_PROXY || '';
const b = await chromium.launch({ executablePath: exe, channel: exe ? undefined : 'chrome', headless: true, args: proxy ? [`--proxy-server=${proxy}`] : [] });
const ctx = await b.newContext({ viewport: { width: 1280, height: 720 } });
await ctx.addInitScript((h) => { if (!localStorage.getItem('dyu-nav-settings')) localStorage.setItem('dyu-nav-settings', JSON.stringify({ state: { ui: 'zh', persona: 'P-CHEN', lexicalOnly: !h, reduceMotion: false, semanticConsent: h }, version: 1 })); }, hybrid);
const page = await ctx.newPage(); const errs = [];
page.on('pageerror', (e) => errs.push(e.message));
const out = {}; const step = (k, v) => { out[k] = v; console.log(k, JSON.stringify(v)); };
const setPersona = (p) => page.evaluate((x) => { const s = JSON.parse(localStorage.getItem('dyu-nav-settings')); s.state.persona = x; localStorage.setItem('dyu-nav-settings', JSON.stringify(s)); }, p);
const rows = () => page.$$eval('.nv-result[data-rid]', (els) => els.slice(0, 6).map((e) => `${e.dataset.rid} ${e.querySelector('.nv-ref__num')?.textContent || ''}`));
if (hybrid) { await page.goto(BASE); for (let i = 0; i < 600; i++) { const s = await page.evaluate(() => window.__navTest?.state().model.status); if (s === 'ready' || s === 'failed') { step('model', s); break; } await page.waitForTimeout(500); } }
await page.goto(`${BASE}#/contribute/1`);
await page.getByRole('button', { name: zh['upload.sample'] }).click();
await page.getByText('R38.pdf').waitFor({ timeout: 30000 });
await page.getByRole('button', { name: zh['upload.extract'] }).click();
step('extract', await page.locator('main p.body').first().innerText());
await page.getByRole('button', { name: zh['nav.next'] }).click();
// step 3, suggestions by meaning (D-78): in hybrid mode wait until the model has compared every page with the concepts;
// in keyword mode the line offers semantic search instead and nothing is downloaded
const t3 = Date.now(); const status3 = page.locator('main p[role=status]');
for (let i = 0; hybrid && i < 240; i++) { const tx = await status3.innerText(); if (tx && tx !== zh['suggest.meaning.busy']) break; await page.waitForTimeout(250); }
step('meaningSuggestions', { ms: Date.now() - t3, status: await status3.innerText(), chips: await page.$$eval('.nv-sugg', (els) => els.filter((e) => e.querySelector('.nv-sugg__meaning')).map((e) => `${e.querySelector('b')?.textContent} · ${e.querySelector('.nv-sugg__meaning')?.textContent}`)) });
// then keep four (accept all, remove the lowest: meaning-only suggestions are listed last) and choose 人工智慧與Python
const chips = await page.$$eval('.nv-sugg b', (els) => els.map((e) => e.textContent));
step('suggestedConcepts', chips);
await page.getByRole('button', { name: zh['suggest.acceptAll'] }).click();
const removeBtns = page.getByRole('button', { name: zh['suggest.reject'] });
const nChips = await page.locator('.nv-sugg--ink').count();
for (let i = 0; i < Math.max(0, nChips - 4); i++) await removeBtns.last().click();
const courses = await page.$$eval('[role=radiogroup] label b', (els) => els.map((e) => e.textContent));
step('suggestedCourses', courses);
await page.getByRole('radio', { name: /人工智慧與Python/ }).check().catch(async () => { await page.locator('select[aria-label]').first().selectOption({ label: '人工智慧與Python' }); });
await page.getByRole('button', { name: zh['wiz.confirmContinue'] }).click();
// step 4
await page.locator('main input.nv-input').first().fill('用 Python 讓太暗的照片變清楚：直方圖等化實作筆記');
await page.locator('main select.nv-input').first().selectOption('115-1');
await page.getByRole('button', { name: zh['nav.next'] }).click();
// step 5: nothing preselected; the button stays disabled until license and statements are done
step('licensePreselected', await page.locator('input[name=lic]:checked').count());
step('nextDisabledBefore', await page.getByRole('button', { name: zh['license.next'] }).isDisabled());
await page.locator('input[name=lic]').nth(1).check();
for (let i = 1; i <= 3; i++) await page.getByRole('checkbox', { name: zh[`attest.${i}`] }).click();
await page.getByRole('button', { name: zh['license.next'] }).click();
// step 6
await page.locator('main table').first().waitFor({ timeout: 60000 });
step('similar', await page.$$eval('main table tbody tr', (els) => els.map((e) => e.innerText.replace(/\t/g, ' | '))));
await page.getByRole('button', { name: zh['wiz.submit'] }).click();
await page.getByText(zh['done.title']).waitFor();
// not searchable before approval
await page.goto(`${BASE}#/search?q=${encodeURIComponent('Python 直方圖等化 照片太暗')}`); await page.waitForSelector('.nv-result[data-rid]'); await page.waitForTimeout(hybrid ? 1500 : 300);
step('Q23beforeApproval', await rows());
// reviewer approves
await setPersona('P-REV'); await page.goto(`${BASE}#/review`); await page.reload();
await page.getByRole('heading', { name: zh['review.title'] }).waitFor();
step('queue', await page.$$eval('nav[aria-label] button b', (els) => els.map((e) => e.textContent)));
// the reviewer sees which suggestions came from the glossary and which from the semantic model (D-78)
step('reviewSuggestions', await page.locator('main table').first().locator('tbody tr').nth(1).locator('td').nth(2).innerText());
for (let i = 1; i <= 6; i++) await page.getByRole('checkbox', { name: zh[`review.check.${i}`] }).click();
await page.getByRole('button', { name: zh['review.approve'] }).click();
await page.getByText(zh['review.toast.approved']).waitFor();
// student searches again
await setPersona('P-CHEN'); await page.reload();
for (const [id, q] of [['Q23', 'Python 直方圖等化 照片太暗'], ['Q24', '照片太暗、對比度很低，怎麼讓細節變清楚？']]) {
  await page.goto(`${BASE}#/search?q=${encodeURIComponent(q)}`); await page.waitForSelector('.nv-result[data-rid]'); await page.waitForTimeout(400);
  // hybrid: wait for the one re-rank (the model reloads after the persona switch)
  for (let i = 0; hybrid && i < 60 && !(await page.locator('.nv-mode').first().innerText()).includes(zh['mode.hybrid']); i++) await page.waitForTimeout(250);
  await page.waitForTimeout(hybrid ? 600 : 0);
  step(`${id}afterApproval`, { mode: await page.locator('.nv-mode').first().innerText(), rows: await rows() });
}
await page.screenshot({ path: path.join(ROOT, 'qa/e2e-after-approval.png') });
if (hybrid) step('diagnostics', await page.evaluate(async () => {
  const subs = JSON.parse(localStorage.getItem('dyu-nav-submissions')).state.items.filter((x) => x.status === 'approved');
  const r = await window.__navTest.search('Python 直方圖等化 照片太暗', 'P-CHEN', true);
  return { storedVectors: subs.map((x) => Object.keys(x.vectors?.byChunk || {}).length), rows: r.rows.map((x) => `${x.rid} ${x.unit}${x.n} ${x.sim}`) };
}));
step('pageErrors', errs);
await b.close();
fs.writeFileSync(path.join(ROOT, `eval/e2e-contribute${hybrid ? '-hybrid' : ''}.json`), JSON.stringify({ date: new Date().toISOString(), base: BASE, hybrid, ...out }, null, 1));
