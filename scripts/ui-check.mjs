// Interaction checks for My Space (rename, due date), Insights (scope, semester, access filters), Settings (result
// language, text size, clear history) in a real browser. Usage: node scripts/ui-check.mjs [--url http://localhost:4173/]
import fs from 'node:fs';
import { chromium } from 'playwright-core';
const args = process.argv.slice(2);
const BASE = args.indexOf('--url') >= 0 ? args[args.indexOf('--url') + 1] : 'http://localhost:4173/';
const zh = JSON.parse(fs.readFileSync('src/i18n/zh-TW.json', 'utf8'));
const exe = process.env.CHROME || (fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);
const b = await chromium.launch({ executablePath: exe, channel: exe ? undefined : 'chrome', headless: true });
const ctx = await b.newContext({ viewport: { width: 1280, height: 720 } });
await ctx.addInitScript(() => { if (!localStorage.getItem('dyu-nav-settings')) localStorage.setItem('dyu-nav-settings', JSON.stringify({ state: { ui: 'zh', persona: 'P-CHEN', lexicalOnly: true, reduceMotion: false, semanticConsent: false }, version: 1 })); });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
const res = {}; const ok = (k, v) => { res[k] = v; console.log(k, JSON.stringify(v)); };
const persona = (x) => p.evaluate((y) => { const s = JSON.parse(localStorage.getItem('dyu-nav-settings')); s.state.persona = y; localStorage.setItem('dyu-nav-settings', JSON.stringify(s)); }, x);
// My Space: rename and due date, then reload to check they persist
await p.goto(`${BASE}#/me/collections/C-STATS`); await p.waitForTimeout(800);
await p.getByRole('button', { name: zh['me.edit'] }).click();
await p.getByRole('textbox', { name: zh['me.name'] }).fill('統計學期末複習'); await p.getByRole('button', { name: zh['action.save'], exact: true }).click();
await p.getByRole('button', { name: zh['me.changeDue'] }).click();
await p.locator('input[type=date]').fill('2026-12-01'); await p.getByRole('button', { name: zh['action.save'], exact: true }).click();
await p.reload(); await p.waitForTimeout(800);
ok('mySpace', { title: await p.locator('h1').innerText(), meta: (await p.locator('h1 + p').innerText()).replace(/\n/g, ' ') });
// Insights: scope, access
await persona('P-COORD'); await p.goto(`${BASE}#/insights`); await p.reload(); await p.waitForTimeout(800);
const snap = async () => p.evaluate(() => ({ cols: [...document.querySelectorAll('.nv-cov-tables table')].map((t) => t.querySelectorAll('thead th').length - 1), sum: [...document.querySelectorAll('.nv-cov-tables td button, .nv-cov-tables td span')].reduce((s, e) => s + (Number(e.textContent) || 0), 0), gaps: [...document.querySelectorAll('aside section:nth-child(2) p')].map((x) => x.textContent).slice(0, 4) }));
const all = await snap();
await p.getByRole('button', { name: zh['cov.filter.access'] }).click(); await p.getByRole('menuitemradio', { name: zh['access.public'] }).click(); await p.waitForTimeout(300);
const pub = await snap();
await p.getByRole('button', { name: new RegExp(zh['cov.filter.access']) }).click(); await p.getByRole('menuitemradio', { name: zh['cov.access.all'] }).click();
await p.getByRole('button', { name: zh['cov.filter.scope'] }).click(); await p.getByRole('menuitemradio', { name: '會計與資訊管理學系' }).click(); await p.waitForTimeout(300);
ok('insights', { all, publicOnly: pub, scopeAIM: await snap() });
// Settings: result language, text size, clear history
await persona('P-CHEN'); await p.goto(`${BASE}#/search?q=${encodeURIComponent('臨界電壓')}`); await p.reload(); await p.waitForTimeout(800);
const before = await p.$$eval('.nv-result[data-rid]', (els) => els.map((e) => e.dataset.rid));
await p.goto(`${BASE}#/settings`); await p.getByRole('button', { name: 'English', exact: true }).nth(0).waitFor();
await p.getByRole('group', { name: zh['set.lang.results'] }).getByRole('button', { name: zh['lang.content.en'] }).click();
await p.getByRole('group', { name: zh['set.a11y.sizeLabel'] }).getByRole('button', { name: zh['set.a11y.sizeLarge'] }).click();
const zoom = await p.evaluate(() => document.documentElement.style.zoom);
await p.getByRole('button', { name: zh['set.data.history'] }).click(); await p.getByRole('button', { name: zh['set.data.confirm'] }).click();
const hist = await p.evaluate(() => JSON.parse(localStorage.getItem('dyu-nav-collections')).state.history.length);
await p.goto(`${BASE}#/search?q=${encodeURIComponent('臨界電壓')}`); await p.waitForTimeout(800);
const after = await p.$$eval('.nv-result[data-rid]', (els) => els.map((e) => e.dataset.rid + ':' + (e.querySelector('.nv-meta')?.textContent.includes('英文') ? 'en' : 'zh')));
ok('settings', { zoom, historyAfterClear: hist, resultsBefore: before, resultsEnglishFirst: after });
ok('pageErrors', errs);
await b.close();
