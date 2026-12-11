// Builds src/i18n/zh-TW.json and src/i18n/en.json from the string tables in docs/design/UI_COPY.md (D-44: UI_COPY.md wins
// for words). Rows look like "| key (note) | zh | en |"; "a.b.x / y" defines a.b.x and a.b.y, with values split on ／ and " / ".
// Usage: node scripts/i18n-from-copy.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const md = fs.readFileSync(path.join(ROOT, 'docs/design/UI_COPY.md'), 'utf8');
const zh = {}; const en = {}; const dup = [];
const clean = (s) => s.trim().replace(/^`|`$/g, '').replace(/\\\|/g, '|');
for (const line of md.split('\n')) {
  // ranges: "| home.try.1–4 | a／b／c／d | e / f / g / h |" → home.try.1 … home.try.4
  const rg = line.match(/^\|\s*([a-z][A-Za-z0-9.]*\.)(\d+)–(\d+)\s*\|(.*)\|(.*)\|\s*$/);
  if (rg) {
    const zs = clean(rg[4]).split('／'); const es = clean(rg[5]).split(' / ');
    for (let i = Number(rg[2]); i <= Number(rg[3]); i++) { zh[rg[1] + i] = zs[i - Number(rg[2])].trim(); en[rg[1] + i] = es[i - Number(rg[2])].trim(); }
    continue;
  }
  const m = line.match(/^\|\s*([a-z][A-Za-z0-9]*(?:\.[A-Za-z0-9_{}-]+)+)((?:\s*\/\s*[A-Za-z0-9_]+)*)\s*(?:\([^)]*\))?\s*\|(.*)\|(.*)\|\s*$/);
  if (!m) continue;
  const base = m[1]; const extra = m[2] ? m[2].split('/').map((s) => s.trim()).filter(Boolean) : [];
  const keys = [base, ...extra.map((x) => base.replace(/[^.]+$/, x))];
  const zv = keys.length > 1 ? clean(m[3]).split('／') : [clean(m[3])];
  const ev = keys.length > 1 ? clean(m[4]).split(' / ') : [clean(m[4])];
  keys.forEach((k, i) => {
    if (k in zh) dup.push(k);
    zh[k] = (zv[i] ?? zv[0]).trim(); en[k] = (ev[i] ?? ev[0]).trim();
  });
}
// Persona rows ("| P-LIN | 林同學（虛構）・半導體學程 三年級，學生 | Lin (fictional) · … |") → persona.P-LIN.name / .role
for (const m of md.matchAll(/^\|\s*(P-[A-Z]+)\s*\|(.*)\|(.*)\|\s*$/gm)) {
  const [zn, ...zr] = m[2].trim().split('・'); const [enn, ...er] = m[3].trim().split(' · ');
  zh[`persona.${m[1]}.name`] = zn.trim(); zh[`persona.${m[1]}.role`] = zr.join('・').trim();
  en[`persona.${m[1]}.name`] = enn.trim(); en[`persona.${m[1]}.role`] = er.join(' · ').trim();
}
// About: the real-or-simulated table (11 rows, in order) → about.row.N.feature / .status / .how
const about = md.split('**Real or simulated table**')[1]?.split('\n\n')[1] || '';
let n = 0;
for (const line of about.split('\n')) {
  const c = line.split('|').slice(1, -1).map((x) => x.trim());
  if (c.length !== 3 || c[0].startsWith('---') || c[0].startsWith('Feature')) continue;
  n += 1;
  const [fz, fe] = c[0].split(' / '); const [hz, he] = c[2].split(' / ');
  const st = { Real: 'real', Simulated: 'sim', 'Not enabled': 'off' }[c[1]];
  zh[`about.row.${n}.feature`] = fz; en[`about.row.${n}.feature`] = fe; zh[`about.row.${n}.status`] = en[`about.row.${n}.status`] = st;
  zh[`about.row.${n}.how`] = hz; en[`about.row.${n}.how`] = he;
}
fs.writeFileSync(path.join(ROOT, 'src/i18n/zh-TW.json'), JSON.stringify(zh, null, 1) + '\n');
fs.writeFileSync(path.join(ROOT, 'src/i18n/en.json'), JSON.stringify(en, null, 1) + '\n');
console.log(`${Object.keys(zh).length} keys${dup.length ? `; duplicates (last wins): ${dup.join(', ')}` : ''}`);
