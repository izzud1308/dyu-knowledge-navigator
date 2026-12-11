// Retrieval test harness for 大葉知識導航 (DYU Knowledge Navigator): Node loader around the shared search core.
// The pipeline itself lives in src/search/core.mjs, the same file the browser app runs, so every harness result
// (eval/results-*.md) tests the code that ships. This file only reads the dataset from content/.
// Hybrid mode: pass precomputed Xenova/multilingual-e5-small (q8) vectors as `dense`, plus the evidence threshold
// `tau` (calibrated 11 Dec: 0.86; DEMO_STRATEGY.md §7.4). Without vectors it runs keyword + concept mode.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createEngine, parseResource, normalize, tokenize, words, contains, detectLang, passageText, queryText } from '../src/search/core.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// The dataset lives in content/ (repo layout, CLAUDE_CODE_HANDOFF.md §1); harness/ and eval/ sit beside it.
export const DATA = path.join(ROOT, 'content');
const readJSON = (p) => JSON.parse(fs.readFileSync(path.join(DATA, p), 'utf8'));

const engine = createEngine({
  concepts: readJSON('atlas/concepts.json'),
  courses: readJSON('atlas/courses.json'),
  units: readJSON('atlas/units.json'),
  colleges: readJSON('atlas/colleges.json'),
  conceptEdges: readJSON('atlas/concept_edges.json'),
  personas: readJSON('personas.json'),
});
export const { atlas, personas, linkConcepts, buildIndex, understand, search, why, excerpts, meta } = engine;
export { normalize, tokenize, words, contains, detectLang, passageText, queryText };

export function loadResource(file) {
  return parseResource(fs.readFileSync(file, 'utf8'));
}
export function loadCorpus(dirs = ['resources']) {
  const resources = [];
  for (const d of dirs) {
    const dir = path.join(DATA, d);
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) resources.push(loadResource(path.join(dir, f)));
  }
  return resources;
}
