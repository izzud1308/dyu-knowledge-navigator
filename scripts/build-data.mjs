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
const parseDir = (d) => fs.readdirSync(path.join(C, d)).filter((f) => f.endsWith('.md')).sort().map((f) => parseResource(read(`${d}/${f}`)));
// Every published resource needs these (CLAUDE.md rule 2). Submissions are checked by the review step instead.
const REQUIRED = ['id', 'provenance', 'license_id', 'access', 'external_ai_ok', 'ingest_allowed'];
const resources = parseDir('resources');
const submissions = parseDir('submissions');
for (const r of resources) for (const k of REQUIRED) if (!(k in r.meta)) throw new Error(`${r.meta.id || '?'}: missing ${k}`);
const write = (name, data) => { fs.writeFileSync(path.join(OUT, name), JSON.stringify(data)); return `${name} ${(fs.statSync(path.join(OUT, name)).size / 1024).toFixed(0)} KB`; };
console.log([
  write('corpus.json', { resources }),
  write('submissions.json', { submissions }),
  write('atlas.json', { concepts: json('atlas/concepts.json'), courses: json('atlas/courses.json'), units: json('atlas/units.json'), colleges: json('atlas/colleges.json'), conceptEdges: json('atlas/concept_edges.json'), courseConcepts: json('atlas/course_concepts.json') }),
  write('personas.json', json('personas.json')),
].join(' · '));
