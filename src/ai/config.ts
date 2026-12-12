// Concept suggestions by meaning (D-78): calibrated on the dev split only by harness/ai-eval.mjs (eval/results-ai.md §1,
// rule fixed in advance: no suggestion for any dev off-topic fixture, then the best F1 on the dev resources).
// tests/ai.spec.ts fails if these drift from eval/results-ai.json. Never tune them on the test split or the fixtures.
export const CONCEPT_FLOOR = 0.87;
export const CONCEPT_MARGIN = 0.05;
export const CONCEPT_K = 3;
