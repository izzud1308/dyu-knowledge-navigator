# 大葉知識導航 DYU Knowledge Navigator

Student competition prototype for the Da-Yeh University × D∞ Academy "My AI Smart Campus" competition.
**Not an official Da-Yeh University service.** People, lecturers and most materials are fictional or synthetic; the
About page in the app lists what is real and what is simulated.

Search course materials and student notes by concept, in Chinese or English, and open the exact slide or page.

## Run it

Needs Node.js 20 or later (Windows, macOS or Linux).

```
npm install
npm run dev        # http://localhost:5173
npm test           # harness baselines, permission (leak) tests, i18n keys
npm run build      # static site in dist/ (set VITE_BASE=/repo-name/ for GitHub Pages)
```

## How search works

- **Keyword + concepts** (always on): BM25 over Chinese words and bigrams and English words, with the bilingual concept
  glossary in `content/atlas/`. Same code in the app and in the test harness: `src/search/core.mjs`.
- **Hybrid** (when the model is ready): the multilingual-e5-small model (q8) runs in a Web Worker in your browser.
  The first visit downloads about 135 MB from Hugging Face; the browser keeps it in its cache. Every file is checked
  against the pinned revision and its sha256 (`src/search/model-manifest.json`) before it is used. Your queries never
  leave the device. If the model cannot load, search keeps working in keyword + concept mode and says so.
- **Source excerpts** quote sentences from the permitted passages word for word. Nothing is generated.

## Data and scripts

| Command | Does |
| --- | --- |
| `npm run data:build` | `content/` → `public/data/*.json` (no model needed) |
| `npm run data:embed` | Passage vectors → `public/data/vectors.bin` and concept vectors → `public/data/concept-vectors.json`; reuses unchanged ones. Needs the model in `models/` (or `ALLOW_DOWNLOAD=1` for the passage step) |
| `npm run i18n` | `docs/design/UI_COPY.md` → `src/i18n/*.json` |
| `node scripts/browser-test.mjs` | Real-browser test with an installed Chrome: first visit, cache, phone layout, failures |
| `node scripts/calibrate.mjs eval/vectors-browser.json` | Evidence threshold τ on the development queries |

Model files (`models/`), `node_modules/`, `dist/` and `public/ort/` are never committed or zipped.

## Documents

Start with `docs/PROJECT_STATE.md`, then `docs/design/CLAUDE_CODE_HANDOFF.md`. Test results are in `eval/`; the final QA and
submission-readiness report is `docs/FINAL_QA_REPORT.md`; the AI enhancement report is `docs/AI_ENHANCEMENT_REPORT.md`.

## Checks

```
npm test                          # harness baselines, leak tests, i18n keys
npm run eval:hybrid               # browser hybrid regression from committed vectors (no model needed)
npm run eval:heldout              # held-out questions (eval/heldout.json), never used for tuning
npm run eval:ai                   # AI enhancements (D-78): concept suggestions by meaning, from committed vectors
npm run preview                   # then, in another terminal, against http://localhost:4173/:
npm run test:routes               # every route, zh and en, 1280 × 720, 820 × 1180 and 390 × 844
npm run test:e2e                  # contribute → review → searchable (add -- --hybrid for semantic mode)
node scripts/ui-check.mjs         # My Space, Insights filters, Settings
node scripts/browser-test.mjs     # model download, cache, fallbacks, phone layout
```

The browser scripts need an installed Chrome (`CHROME=/path/to/chrome` if it is not found).

## Licenses

See `LICENSES.md`: demo content licenses, OpenStax and textbook records (links only), public DYU sources, the
embedding model (MIT, downloaded by the browser), third-party packages and fonts. The license for the project's own code
is still to be chosen by the author.
