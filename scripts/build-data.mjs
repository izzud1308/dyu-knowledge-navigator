// data:build: turns content/ into the JSON files the app loads from public/data/. No model needed.
// The app builds the BM25 index in the browser from corpus.json with the same core as the harness (src/search/core.mjs).
// Usage: node scripts/build-data.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseResource } from '../src/search/core.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const C = path.join(ROOT, 'content');
const OUT = path.join(ROOT, 'public/data');
fs.mkdirSync(OUT, { recursive: true });
const read = (p) => fs.readFileSync(path.join(C, p), 'utf8');
const json = (p) => JSON.parse(read(p));
// Figures: parseResource drops Markdown images from the indexed text; the viewer still needs them, per unit.
// Images are copied to public/figures/ (the -960 copy when one exists, for size).
const FIG = path.join(C, 'figures'); const FIG_OUT = path.join(ROOT, 'public/figures');
fs.mkdirSync(FIG_OUT, { recursive: true });
function figuresOf(src) {
  const out = {}; const re = /<!--\s*(slide|page|section):\s*(\d+)/g; const marks = [...src.matchAll(re)];
  marks.forEach((m, i) => {
    const body = src.slice(m.index, i + 1 < marks.length ? marks[i + 1].index : src.length);
    for (const im of body.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) {
      const base = path.basename(im[2]); const small = base.replace(/\.png$/, '-960.png');
      const file = fs.existsSync(path.join(FIG, small)) ? small : base;
      if (!fs.existsSync(path.join(FIG, file))) throw new Error(`missing figure ${file}`);
      fs.copyFileSync(path.join(FIG, file), path.join(FIG_OUT, file));
      (out[m[2]] ||= []).push({ src: `figures/${file}`, alt: im[1] });
    }
  });
  return out;
}
// The contribution wizard's 「使用範例檔案」 is the real R38 sample PDF (content/samples/), extracted in the browser.
fs.mkdirSync(path.join(ROOT, 'public/samples'), { recursive: true });
fs.copyFileSync(path.join(C, 'samples/R38.pdf'), path.join(ROOT, 'public/samples/R38.pdf'));
const parseDir = (d) => fs.readdirSync(path.join(C, d)).filter((f) => f.endsWith('.md')).sort().map((f) => {
  const src = read(`${d}/${f}`); const r = parseResource(src); const figures = figuresOf(src);
  return Object.keys(figures).length ? { ...r, figures } : r;
});
// Every published resource needs these (CLAUDE.md rule 2). Submissions are checked by the review step instead.
const REQUIRED = ['id', 'provenance', 'license_id', 'access', 'external_ai_ok', 'ingest_allowed'];
const resources = parseDir('resources');
const submissions = parseDir('submissions');
for (const r of resources) for (const k of REQUIRED) if (!(k in r.meta)) throw new Error(`${r.meta.id || '?'}: missing ${k}`);
const write = (name, data) => { fs.writeFileSync(path.join(OUT, name), JSON.stringify(data)); return `${name} ${(fs.statSync(path.join(OUT, name)).size / 1024).toFixed(0)} KB`; };
console.log([
  write('corpus.json', { resources }),
  write('submissions.json', { submissions }),
  write('atlas.json', { concepts: json('atlas/concepts.json'), courses: json('atlas/courses.json'), units: json('atlas/units.json'), colleges: json('atlas/colleges.json'), conceptEdges: json('atlas/concept_edges.json'), courseConcepts: json('atlas/course_concepts.json'), courseRelations: json('atlas/course_relations.json'), unitsOverview: json('atlas/units_overview.json'), unitSources: json('atlas/unit_sources.json') }),
  write('personas.json', json('personas.json')),
].join(' · '));
