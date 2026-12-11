# Search test harness (reference implementation)

The harness runs the planned search pipeline (AI_ARCHITECTURE.md §5–6) on the real demo text in `content/`. It accepts any query; nothing in it is specific to a test query. The app ports `search.mjs` to `src/search/` and keeps `queries.json` as test cases.

Requirements: Node 20 or later (for `Intl.Segmenter`). The keyword + concept mode needs no install.

| File | What it does |
| --- | --- |
| `search.mjs` | Normalization, tokenizer, concept linking, BM25, expansion, permissions, boosts, diversity, evidence gate, listing rule, extractive excerpts. Optional hybrid branch (dense vectors + RRF) |
| `queries.json` | 74 queries with their checks (Q01–Q26, candidates, homepage examples, development queries in English and Chinese, follow-ups, and the final-check `E-*` queries) |
| `run.mjs` | Runs the queries and writes `eval/results-<tag>.md` and `.json` |
| `verify.mjs` | Checks that every excerpt is verbatim at the cited slide or page, and that no restricted text reaches a persona without access |
| `artdata.mjs` | Extracts the data the design artboards show (results, snippets, counts, coverage tables, wizard suggestions) |
| `embed.mjs` | Embeds passages and queries with `Xenova/multilingual-e5-small` (q8, 384 dimensions). Needs the model files locally |

## Keyword + concept mode (tested)

```
node harness/run.mjs --tag final
node harness/verify.mjs eval/results-final.json
node harness/run.mjs --tag final-approved --with-submissions R38,R35 --only Q22,Q23,Q24
node harness/verify.mjs eval/results-final-approved.json --with-submissions R38,R35
node harness/artdata.mjs > eval/artdata.json
```

Expected (2026-12-11, 74 queries): 110 / 124 checks; 111 / 111 excerpts verbatim; 0 leaks. The failing checks are explained in DEMO_STRATEGY.md §7.5.

## Hybrid mode (tested 11 Dec in Node)

The model files come from `huggingface.co`, which redirects to `us.aws.cdn.hf.co`; both hosts must be reachable. `embed.mjs` checks the size and sha256 of the two large files before loading. Expected with τ = 0.86: 117 / 124 checks, 105 / 105 excerpts verbatim, 0 leaks (DEMO_STRATEGY.md §7.4). Steps:

```
cd harness && npm install && cd ..
# put tokenizer.json, config.json, tokenizer_config.json, special_tokens_map.json and onnx/model_quantized.onnx
# (revision 761b726dd34fb83930e26aab4e9ac3899aa1fa78) under models/Xenova/multilingual-e5-small/
node harness/embed.mjs
node harness/embed.mjs --with-submissions R38,R35
node harness/run.mjs --tag hybrid --vectors eval/vectors.json --tau 0.86
node harness/verify.mjs eval/results-hybrid.json
node harness/run.mjs --tag hybrid-approved --with-submissions R38,R35 --only Q22,Q23,Q24 --vectors eval/vectors-with-R38-R35.json --tau 0.86
```

## Browser hybrid regression (reproducible from the repository, no model needed)

The Chrome run (DEMO_STRATEGY.md §7.7) is repeatable from two committed files: the passage vectors the app ships (`public/data/vectors.bin`, `vectors.meta.json`) and the 66 query vectors the app's worker made in Chrome, one query per call (`eval/browser-query-vectors.json`, float32 in base64, about 140 KB). `scripts/assemble-vectors.mjs` joins them into `eval/vectors-browser.json` (ignored by git and left out of the ZIP because it is rebuilt) after checking that both come from the same model and revision.

```
npm run eval:hybrid
```

Expected (2026-12-12): 116 / 124 checks at τ = 0.86, 104 / 104 excerpts verbatim, 0 leaks; `npm test` runs the same check. `scripts/browser-test.mjs` rewrites `eval/browser-query-vectors.json` whenever it runs (re-runs on 11 and 12 Dec gave bit-identical vectors). The Node baseline above (117 / 124, `eval/vectors.json`) still needs the model files and `embed.mjs`.

Re-calibrate τ whenever the corpus changes: D-P1–D-P4 must pass and D-N1–D-N8 (English and Chinese) must fail. Chinese questions score 0.03–0.05 higher than English ones. Model files and `eval/vectors*.json` are not part of the ZIP.
