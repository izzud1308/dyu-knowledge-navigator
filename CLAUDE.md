# CLAUDE.md: DYU Knowledge Navigator 大葉知識導航

## Read first
- docs/PROJECT_STATE.md (source of truth; add a D-xx row when a decision changes, never delete rows)
- docs/design/CLAUDE_CODE_HANDOFF.md, then the UI_SPEC.md section for the screen you are building

## Product rules
1. Never invent data. Course names come only from content/atlas/courses.json. No real people's names.
   No performance numbers except in eval/results-*.md written by the harness.
2. Every resource needs provenance, license_id, access, external_ai_ok and ingest_allowed.
   Run `npm run data:build` and `npm test` before finishing a task.
3. Permissions are applied before retrieval. Restricted, private and link-only text never appears in results,
   excerpts, facet counts, suggestions or source excerpts. The leak tests must pass.
4. Source excerpts quote sentences verbatim. No generated, translated or paraphrased passage text.
5. The LLM layer is not part of the competition build (D-55). Do not add LLM code, SDKs or keys.
6. Never put API keys or secrets in code, the bundle, the repository or the ZIP.
7. Label everything simulated or synthetic, with the strings in docs/design/UI_COPY.md.
8. Mode indicator strings are exactly UI_COPY.md mode.*; never call keyword matching semantic.
8a. Normalize extracted PDF text (NFC, then NFKC on CJK radical blocks) before indexing (D-64). Only Markdown, text and
    born-digital PDF are supported; other formats show "not supported yet". Port harness/search.mjs; keep its tests passing.
8b. Hybrid search: tested in Node (117 / 124) and in Chrome through the app's worker (116 / 124 on browser-made query
    vectors; DEMO_STRATEGY.md §7.4, §7.7). τ = 0.86 (src/search/config.ts), recalibrated on browser vectors with
    scripts/calibrate.mjs. Embed one text per call everywhere (q8 vectors depend on their batch). Re-run
    scripts/browser-test.mjs and scripts/calibrate.mjs after any content or model change. If the model cannot be served,
    ship keyword + concept mode: mode.failed, and About's 多語言語意搜尋 row shows 未啟用.
    `npm run eval:hybrid` (and `npm test`) re-checks the browser result from committed vectors, without the model.
8c. List a result only if it can show why it matched (concept, curated part, query word, or hybrid sim ≥ τ), and count
    passages with the viewer's match rule. Never show index bigrams as matched words (AI_ARCHITECTURE.md §5.2a).
    Index a record's `description` only; never index `record_note`.

## UI rules
9. Every visible string goes through t(); zh-TW and en dictionaries must have the same keys (test enforces it).
10. Style with nv- classes and tokens only (src/styles). Tailwind utilities for layout only. No raw hex, no new font sizes.
11. Use Radix primitives for dialogs, menus, popovers, tabs, switches, radios and checkboxes; real buttons and links.
12. Check each screen at 1280×720 and 390×844 in both languages against docs/design/screens/ before calling it done.

## Engineering rules
13. Keep dependencies minimal. Ask before adding a runtime package above 100 KB minified.
14. Cross-platform scripts only (the author uses Windows). No bash-only commands.
15. One feature per session, named by its MVP_SCOPE.md id (e.g. "P0-04 result rows per UI_SPEC §4").
