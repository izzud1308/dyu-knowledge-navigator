// Evidence threshold τ for hybrid mode (AI_ARCHITECTURE.md §5.2a). Recalibrated in the browser on the app's
// one-text-per-call vectors: see DEMO_STRATEGY.md §7.6 and eval/browser-calibration.md.
export const TAU = 0.86;
// Results are re-ranked by meaning at most once per query (CLAUDE_CODE_HANDOFF.md §6).
export const RERANK_MS = 240;
