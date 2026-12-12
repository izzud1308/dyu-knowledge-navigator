// The app's search runs the same core as the harness. These tests run the harness on the shared core and check the
// recorded baselines, then check permissions on what the Search page would show for every persona.
import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createEngine } from '../src/search/core.mjs';
import { runSearch } from '../src/search/engine';
import type { DataState } from '../src/data/store';

const run = (args: string[]) => execFileSync(process.execPath, args, { encoding: 'utf8' });
const tally = (md: string) => ({ pass: (md.match(/✅/g) || []).length, fail: (md.match(/❌/g) || []).length });

describe('harness on the shared core', () => {
  it('keyword + concept mode: 110 / 124 checks, every excerpt verbatim, no leaks', () => {
    run(['harness/run.mjs', '--tag', 'test-keyword']);
    expect(tally(fs.readFileSync('eval/results-test-keyword.md', 'utf8'))).toEqual({ pass: 110, fail: 14 });
    expect(run(['harness/verify.mjs', 'eval/results-test-keyword.json'])).toMatch(/\((\d+) verbatim, 0 not\) · leaks 0/);
  });
  it('hybrid mode on browser-made query vectors, τ 0.86: 116 / 124, no leaks', () => {
    // rebuilt from committed files (public/data/vectors.bin, eval/browser-query-vectors.json); no model needed
    run(['scripts/assemble-vectors.mjs']);
    run(['harness/run.mjs', '--tag', 'test-hybrid', '--vectors', 'eval/vectors-browser.json', '--tau', '0.86']);
    expect(tally(fs.readFileSync('eval/results-test-hybrid.md', 'utf8'))).toEqual({ pass: 116, fail: 8 });
    expect(run(['harness/verify.mjs', 'eval/results-test-hybrid.json'])).toMatch(/\((\d+) verbatim, 0 not\) · leaks 0/);
  });
});

describe('held-out evaluation (D-77)', () => {
  // Reproducibility only: the committed report must come out the same from committed files. No score is asserted,
  // so nothing invites tuning against the held-out set.
  it.runIf(fs.existsSync('eval/heldout-query-vectors.json') && fs.existsSync('eval/results-heldout.json'))('reproduces eval/results-heldout.json from committed files', () => {
    run(['harness/heldout.mjs', '--out', 'eval/results-test-heldout']);
    const strip = (f: string) => { const j = JSON.parse(fs.readFileSync(f, 'utf8')); delete j.date; return j; };
    expect(strip('eval/results-test-heldout.json')).toEqual(strip('eval/results-heldout.json'));
  });
});

describe('permissions on the Search page (leak test)', () => {
  const pub = (f: string) => JSON.parse(fs.readFileSync(`public/data/${f}`, 'utf8'));
  const atlas = pub('atlas.json'); const personas = pub('personas.json'); const corpus = pub('corpus.json');
  const engine = createEngine({ ...atlas, personas });
  const index = engine.buildIndex(corpus.resources);
  const resources = Object.fromEntries(corpus.resources.map((r: any) => [r.meta.id, r]));
  const d = { status: 'ready', engine, index, resources, resourceList: corpus.resources, pv: null, courseConcepts: atlas.courseConcepts, conceptEdges: atlas.conceptEdges, courseRelations: atlas.courseRelations, unitsOverview: atlas.unitsOverview, unitSources: atlas.unitSources, personaList: personas, timings: {} } as unknown as DataState;
  const queries: { query: string }[] = JSON.parse(fs.readFileSync('harness/queries.json', 'utf8'));
  const hidden = corpus.resources.filter((r: any) => r.meta.access !== 'public');
  it('rows, passages and excerpts only come from resources the persona may read', () => {
    for (const p of personas) for (const { query } of queries) {
      const v = runSearch(d, query, p.id, null);
      for (const r of [...v.rows, ...v.passages]) expect(engine.allowedFor(resources[r.rid].meta, p.id), `${p.id} ${query} ${r.rid}`).toBe(true);
      for (const e of v.evidence) expect(engine.allowedFor(resources[e.rid].meta, p.id)).toBe(true);
      // restricted stubs carry metadata only, never text
      for (const s of v.stubs) expect(Object.keys(s)).not.toContain('text');
    }
  });
  it('no text of a hidden resource appears for a guest', () => {
    for (const { query } of queries) {
      const v = runSearch(d, query, 'P-GUEST', null);
      const shown = [...v.rows.map((r) => r.snippet.text), ...v.evidence.map((e) => e.text)].join('\n');
      for (const r of hidden) for (const u of r.units) for (const line of u.text.split('\n').filter((l: string) => l.trim().length > 20)) expect(shown.includes(line.trim()), `${r.meta.id}`).toBe(false);
    }
  });
});
