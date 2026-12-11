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
| `npm run data:embed` | Passage vectors → `public/data/vectors.bin`; reuses unchanged ones. Needs the model in `models/` (or `ALLOW_DOWNLOAD=1`) |
| `npm run i18n` | `docs/design/UI_COPY.md` → `src/i18n/*.json` |
| `node scripts/browser-test.mjs` | Real-browser test with an installed Chrome: first visit, cache, phone layout, failures |
| `node scripts/calibrate.mjs eval/vectors-browser.json` | Evidence threshold τ on the development queries |

Model files (`models/`), `node_modules/`, `dist/` and `public/ort/` are never committed or zipped.

## Documents

Start with `docs/PROJECT_STATE.md`, then `docs/design/CLAUDE_CODE_HANDOFF.md`. Test results are in `eval/`.

## Licenses

Code: to be chosen by the team. Content: see each resource's `license_id` in `content/resources/` and
`docs/design/UI_COPY.md` (about.sources). KaTeX fonts: MIT. Model: intfloat/multilingual-e5-small (MIT), served by Hugging Face.
