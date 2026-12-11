import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const shot = async (persona, hash, file, w = 1280, h = 720, ui = 'zh') => {
  const ctx = await b.newContext({ viewport: { width: w, height: h } });
  await ctx.addInitScript(([p, u]) => localStorage.setItem('dyu-nav-settings', JSON.stringify({ state: { ui: u, persona: p, lexicalOnly: true, reduceMotion: false, semanticConsent: false }, version: 1 })), [persona, ui]);
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 120)); });
  await p.goto(`http://localhost:4173/${hash}`); await p.waitForTimeout(1200);
  await p.screenshot({ path: `qa/${file}.png` });
  console.log(file, errs.filter((e) => !/fonts|ERR_TUNNEL/.test(e)).join(' | ') || 'ok');
  await ctx.close();
};
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i += 4) await shot(args[i], args[i + 1], args[i + 2], ...(args[i + 3] === 'phone' ? [390, 844] : args[i + 3] === 'en' ? [1280, 720, 'en'] : []));
await b.close();
