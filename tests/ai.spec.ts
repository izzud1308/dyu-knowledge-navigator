// AI enhancements beyond search (D-78): the evaluation reproduces from committed files, the app uses the thresholds
// chosen on the dev split, and permissions are applied before any comparison. No test score is asserted here, so
// nothing invites tuning against the test split or the fixtures.
import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { CONCEPT_FLOOR, CONCEPT_K, CONCEPT_MARGIN } from '../src/ai/config';
import { relatedByMeaning, suggestConcepts } from '../src/ai/semantic.mjs';

const run = (args: string[]) => execFileSync(process.execPath, args, { encoding: 'utf8' });
const committed = JSON.parse(fs.readFileSync('eval/results-ai.json', 'utf8'));
const unit = (xs: number[]) => { const n = Math.hypot(...xs); return Float32Array.from(xs.map((x) => x / n)); };

describe('AI enhancements (D-78)', () => {
  it('reproduces eval/results-ai.json from committed vectors, without the model', () => {
    run(['harness/ai-eval.mjs', '--out', 'eval/results-test-ai']);
    const strip = (f: string) => { const j = JSON.parse(fs.readFileSync(f, 'utf8')); delete j.date; delete j.runtime; return j; };
    expect(strip('eval/results-test-ai.json')).toEqual(strip('eval/results-ai.json'));
  });
  it('the app uses the thresholds chosen on the dev split', () => {
    expect({ floor: CONCEPT_FLOOR, margin: CONCEPT_MARGIN, k: CONCEPT_K }).toEqual(committed.concept.calibration.chosen);
  });
  it('concept suggestions respect the floor, the margin and the limit', () => {
    const page = [{ id: 'p', unit: 'page', number: 1, vec: unit([1, 0, 0]) }];
    const cv = { A: unit([1, 0.1, 0]), B: unit([1, 0.3, 0]), C: unit([0, 1, 0]), D: unit([1, 0.2, 0]) };
    const ids = (o: object) => suggestConcepts(page, cv, o).map((c) => c.id);
    expect(ids({ floor: 0.9, margin: 0.05, k: 3 })).toEqual(['A', 'D', 'B']);
    expect(ids({ floor: 0.9, margin: 0.05, k: 2 })).toEqual(['A', 'D']);
    expect(ids({ floor: 0.9, margin: 0.02, k: 3 })).toEqual(['A', 'D']); // cosines: A 0.995, D 0.981, B 0.958, C 0
    expect(ids({ floor: 0.9, margin: 0.01, k: 3 })).toEqual(['A']);
    expect(ids({ floor: 0.999, margin: 0.05, k: 3 })).toEqual([]);
  });
  it('permissions are applied before comparison: a hidden resource is never compared or returned', () => {
    const v = unit([1, 0]);
    const prof = new Map([['OPEN', [{ id: 'o', unit: 'page', number: 1, vec: unit([1, 0.5]) }]], ['HIDDEN', [{ id: 'h', unit: 'page', number: 1, vec: v }]]]);
    const out = relatedByMeaning([{ id: 't', unit: 'page', number: 1, vec: v }], prof, { allow: (rid) => rid !== 'HIDDEN', floor: -1 });
    expect(out.map((r) => r.rid)).toEqual(['OPEN']);
    expect(committed.leaks).toBe(0);
  });
});
