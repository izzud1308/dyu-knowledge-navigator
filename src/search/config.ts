// Evidence threshold τ for hybrid mode (AI_ARCHITECTURE.md §5.2a). Recalibrated in the browser on the app's
// one-text-per-call vectors: see DEMO_STRATEGY.md §7.6 and eval/browser-calibration.md.
export const TAU = 0.86;
// Results are re-ranked by meaning at most once per query (CLAUDE_CODE_HANDOFF.md §6).
export const RERANK_MS = 240;
// Duplicate check with e5 vectors (D-72): an exact copy scores 1.00 and a copy missing its last line 0.98, while
// different notes on the same topic score 0.91–0.93 (measured 11 Dec). The TF-IDF placeholder keeps the 0.92 rule.
export const DUP_SEMANTIC = 0.97;
