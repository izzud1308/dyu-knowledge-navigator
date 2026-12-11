// npm run package: the submission ZIP, built from an allow-list (IMPLEMENTATION_PLAN.md §7). Fails above 9.5 MB.
// Never included: node_modules/, dist/, models/ (the 135 MB model), public/ort/, qa/, eval/vectors*.json, .env files,
// and the design renders, assets and token copies in docs/design/ (the tokens already live in src/styles/).
// No dependencies: a small ZIP writer (deflate from node:zlib). Usage: node scripts/package-zip.mjs [out.zip]
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, '..', 'DYU-Knowledge-Navigator.zip'));
const TOP = 'DYU-Knowledge-Navigator';
const LIMIT = 9.5 * 1024 * 1024;
const ALLOW = ['README.md', 'LICENSES.md', 'CLAUDE.md', 'package.json', 'package-lock.json', 'index.html', 'vite.config.ts', 'vitest.config.ts', 'tsconfig.json', '.gitignore',
  '.github', 'src', 'scripts', 'harness', 'tests', 'content', 'public/favicon.svg', 'public/data', 'docs', 'eval'];
const DENY = [/^docs\/design\/(screens|assets|tokens)\//, /^eval\/vectors.*\.json$/, /^eval\/results-test-/, /(^|\/)\.env/, /(^|\/)node_modules\//, /\.DS_Store$/];

const files = [];
const walk = (rel) => {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) return;
  if (fs.statSync(abs).isDirectory()) for (const e of fs.readdirSync(abs).sort()) walk(rel ? `${rel}/${e}` : e);
  else if (!DENY.some((re) => re.test(rel))) files.push(rel);
};
ALLOW.forEach(walk);

const table = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = (b) => { let c = 0xffffffff; for (const x of b) c = table[(c ^ x) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const parts = []; const central = []; let offset = 0;
const now = new Date();
const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
for (const rel of files) {
  const data = fs.readFileSync(path.join(ROOT, rel));
  const name = Buffer.from(`${TOP}/${rel}`, 'utf8');
  const comp = zlib.deflateRawSync(data, { level: 9 });
  const crc = crc32(data);
  const h = Buffer.alloc(30);
  h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x0800, 6); h.writeUInt16LE(8, 8);
  h.writeUInt16LE(dosTime, 10); h.writeUInt16LE(dosDate, 12); h.writeUInt32LE(crc, 14); h.writeUInt32LE(comp.length, 18);
  h.writeUInt32LE(data.length, 22); h.writeUInt16LE(name.length, 26); h.writeUInt16LE(0, 28);
  parts.push(h, name, comp);
  const c = Buffer.alloc(46);
  c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8); c.writeUInt16LE(8, 10);
  c.writeUInt16LE(dosTime, 12); c.writeUInt16LE(dosDate, 14); c.writeUInt32LE(crc, 16); c.writeUInt32LE(comp.length, 20);
  c.writeUInt32LE(data.length, 24); c.writeUInt16LE(name.length, 28); c.writeUInt32LE(offset, 42);
  central.push(c, name);
  offset += 30 + name.length + comp.length;
}
const cd = Buffer.concat(central);
const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10);
end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
const zip = Buffer.concat([...parts, cd, end]);
if (zip.length > LIMIT) { console.error(`ZIP is ${(zip.length / 1048576).toFixed(2)} MB, over the 9.5 MB limit`); process.exit(1); }
fs.writeFileSync(OUT, zip);
console.log(`${path.basename(OUT)}: ${files.length} files, ${(zip.length / 1048576).toFixed(2)} MB`);
