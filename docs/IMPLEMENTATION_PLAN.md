# Implementation Plan: Stack, Architecture, Roadmap and Packaging

Status: Phase 3 plan, updated in Phase 4. **No code yet.** Phase 4 design finished on 11 Dec; the build starts from `docs/design/CLAUDE_CODE_HANDOFF.md`.
Date: 2026-12-11 · Deadline: Fri 18 Dec 2026, 23:00 Taiwan time (22:00 Bangkok)

---

## 1. Technology stack comparison

**Criteria:**
- How well Claude Code can build and maintain it.
- Ease on Windows laptops.
- Reliability for judges.
- Archive size.
- Path to production.
- Cost and external dependencies.
- Whether the AI can be real.

| Option | Claude Code fit | Windows ease | Demo reliability | ZIP size | Path to production | Cost and dependencies | Real AI possible | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **A. Vite + React + TypeScript static SPA**, with search in the browser | Excellent: very common stack, fast feedback | Node only | High: static files, no server, works offline after first load | Small (source < 1 MB) | Frontend reusable; backend added later | Free hosting (GitHub Pages, Netlify or Vercel); no keys | Yes: Transformers.js embeddings plus BM25 | **Recommended** |
| B. Next.js (React framework with server routes) | Excellent | Node only | High if deployed; more moving parts locally | Small | Good: API routes become the backend | Free tiers; server features unused in the demo | Yes | Good, but adds complexity that is not needed now |
| C. Vue/Nuxt or SvelteKit | Good | Node only | High | Small | Good | Free | Yes | Viable; fewer ready-made accessible components than React with shadcn/ui |
| D. Python FastAPI backend + React frontend | Good | Python **and** Node; virtual environments on Windows are fragile | Medium: two processes to start; judges must install both | Medium | Strong for ML and OCR later | Free locally; hosting a backend costs or sleeps on free tiers | Yes (server-side models) | Better for production than for this deadline |
| E. Streamlit or Gradio | Good | Python only | Medium | Small | Weak: hard to evolve into a product UI | Free | Yes | Looks like a demo, not a product. Rejected. |
| F. Clickable design prototype (Figma, Framer) | n/a | n/a | High, but scripted | Small | None | Free tiers | **No**: cannot honestly show retrieval | Rejected as the main prototype; fine for Phase 4 mockups |

### Libraries chosen (one per job, small)
| Job | Choice | Alternative | Why |
| --- | --- | --- | --- |
| UI | React + TypeScript + Tailwind CSS v4 (layout utilities) + the Phase 4 design-system CSS (`nv-` classes) + Radix primitives for behavior (D-56) | shadcn/ui styled components; Material UI | Accessible primitives; one source of visual truth (the design tokens); code lives in the repo |
| Icons | `lucide-react`, stroke width 1.75 | — | Matches the design; tree-shaken |
| Routing | React Router with **hash routing** | Browser history routing | Deep links work on any static host, and in a local static server, without rewrite rules |
| State | Zustand (with persistence for collections and settings) | Redux Toolkit | Tiny and simple |
| Browser storage | `idb-keyval` (IndexedDB) for uploads and submissions | Dexie | Minimal API |
| Markdown and math | react-markdown + remark-math + rehype-katex (KaTeX) | MathJax | Fast; static rendering |
| Graph | Custom fixed-slot layout: HTML nodes over one SVG layer (D-47; CLAUDE_CODE_HANDOFF.md §4.4) | React Flow, only if P2-06 (global map) is built | One- and two-hop graphs need no library; exact match to the design |
| PDF text (uploads) | `pdfjs-dist` | — | Standard; runs in a worker |
| Embeddings | `@huggingface/transformers` (Transformers.js) with `Xenova/multilingual-e5-small` (q8) in a Web Worker; the same library in Node for build scripts | API embeddings | No keys, no cost, private, offline after the first download |
| Lexical search | Custom BM25 in TypeScript (~200 lines) with `Intl.Segmenter` + bigrams | Orama (BM25, vector and hybrid in one library); MiniSearch | Fully explainable signals for "why matched"; no hidden scoring. Chinese tokenization needs custom code either way. |
| Validation | zod (shared by scripts and the app) | — | One schema source |
| Scripts | `tsx` (run TypeScript in Node), `gray-matter` (front-matter) | — | Cross-platform; no shell-specific commands |
| Tests | Vitest | Jest | Same toolchain as Vite |
| Optional LLM proxy | **Not in the competition build (D-55).** Later: ~60-line Node script using built-in `http` and `fetch`; key loaded with `node --env-file=.env.local` | Express | No extra dependency; never bundled |
| Fonts | IBM Plex Sans and Mono, Noto Sans TC and Noto Serif TC from Google Fonts at runtime, with Microsoft JhengHei and PingFang TC as fallbacks (D-40) | Bundled webfonts; system fonts only | The design needs the serif titles and Plex; nothing is bundled, so the ZIP stays small; Google serves CJK fonts in unicode-range slices |

---

## 2. Recommended prototype architecture

```mermaid
flowchart TB
  subgraph Repo
    content[content/: resources *.md, atlas/*.json, personas.json, licenses.json]
    scripts[scripts/: ingest · validate · embed · relate · evaluate · package-zip]
    src[src/: app, pages, components, search core, workers, store, i18n]
  end
  content --> scripts --> data[public/data/: resources.json, chunks.*.json, vectors.*.bin, vectors.meta.json, atlas.json]
  data --> app[Static SPA in the browser]
  src --> app
  app --> worker[Web Worker: Transformers.js e5-small]
  worker -. first use .-> hf[(Model download from Hugging Face, then cached)]
  app -. later, not in the competition build .-> proxy[llm-proxy.mjs + .env.local] -. HTTPS .-> llm[(LLM provider or local Ollama)]
```

### Repository layout
```
dyu-knowledge-navigator/
├─ README.md                  # run, real vs simulated, licenses, participant
├─ CLAUDE.md                  # rules for Claude Code (see §6)
├─ package.json · package-lock.json · .nvmrc · .gitattributes · .env.example
├─ vite.config.ts · tsconfig.json · index.html · tailwind/postcss config
├─ docs/                      # this spec pack (PROJECT_STATE.md first)
│  └─ design/                 # Phase 4: handoff, UI spec, copy, design system, reference renders
├─ content/                   # delivered with the Phase 4 pack (drafted; needs human review)
│  ├─ resources/R01.md … R37.md (R05, R08, R11 assembled with the data; no R35)
│  ├─ submissions/ R38.md R35.md SUB-SEED-01.md   # indexed only after approval
│  ├─ atlas/ colleges.json units.json courses.json concepts.json concept_edges.json course_concepts.json
│  │         course_relations.json (to write from DEMO_DATA_SPEC.md §4)
│  ├─ personas.json · licenses.json (to write from DATA_SCHEMA.md)
│  ├─ figures/ R37-s08-before-after.png …
│  └─ samples/ R38.pdf R35.pdf                     # 「使用範例檔案」 and the math regression sample
├─ harness/  eval/            # reference search pipeline, 60 test queries, results (Phase 4 pack)
├─ scripts/  ingest.ts validate.ts embed.ts relate.ts evaluate.ts package-zip.ts fetch-model.ts
├─ server/   llm-proxy.mjs    # later (F-14); not in the competition build
├─ public/data/               # generated (committed, so the app runs without the model build)
├─ src/
│  ├─ app/ (router, layout, providers)
│  ├─ pages/ Home Search Resource Explore Course Concept Contribute Review MySpace Insights Settings About
│  ├─ components/ ui/ search/ viewer/ atlas/ contribute/ common/
│  ├─ search/ tokenize.ts bm25.ts dense.ts fuse.ts understand.ts explain.ts permissions.ts
│  │          extractive.ts index-builder.ts
│  ├─ workers/ embed.worker.ts · pdf.worker.ts
│  ├─ data/ schemas.ts loaders.ts
│  ├─ store/ persona.ts collections.ts submissions.ts settings.ts
│  ├─ styles/ tokens.css components.css tailwind-theme.css index.css
│  ├─ llm/ provider.ts         # later (F-14); not in the competition build
│  └─ i18n/ zh-TW.json en.json t.ts
└─ tests/ search.spec.ts permissions.leak.spec.ts excerpts.spec.ts i18n.spec.ts eval.spec.ts
```

### Runtime flow
1. **Load** the app shell, then `atlas.json`, `resources.json` and the chunk and vector partitions permitted for the current persona.
2. **Build** the BM25 index in memory, under 100 ms target.
3. **Start** the embedding worker in the background and show its status: "Semantic model: loading 42%…".
4. **Search** is lexical plus concepts immediately, and hybrid once the worker is ready.
5. **Contributions:**
   - The PDF worker extracts text.
   - The embedding worker embeds the new chunks.
   - Suggestions and duplicates are computed locally.
   - On approval, the chunks are added to the persona-visible index and stored in IndexedDB.
6. **Persona switch** rebuilds the candidate set from the permitted partitions.

### npm scripts (cross-platform)
| Script | Does |
| --- | --- |
| `dev` / `build` / `preview` | Vite |
| `data:build` | ingest + validate (no model needed) |
| `data:embed` | embed passages and run `relate` (downloads the model once, ≈ 135 MB with the tokenizer, cached outside the repo) |
| `fetch-model` | Optional: copy the model into `public/models/` for fully offline demos with `npm run preview` (never zipped, never committed: the 118 MB ONNX file is over GitHub's 100 MB per-file limit) |
| `test` | Vitest, including leak tests and guard tests |
| `eval` | Run the EVALUATION_PLAN.md harness and write `eval/results-<date>.md` |
| `package` | Build the submission ZIP from an allow-list; fail if larger than 9.5 MB |

---

## 3. Future university deployment architecture (not built)

```mermaid
flowchart LR
  subgraph Sources
    L[Lecturer opt-in portal]
    LMS[LMS connector: TronClass API, if DYU and vendor agree]
    ST[Student contributions]
    SY[Syllabus and curriculum export]
    LIB[Library: catalog links, reading lists]
  end
  Sources --> ING[Ingestion workers: parse PDF/PPTX/DOCX, OCR zh-Hant/en, math OCR, captions]
  ING --> REVQ[Review console: metadata, rights, takedowns]
  REVQ --> DB[(PostgreSQL: catalog, ACL, audit · pgvector · CJK full-text)]
  ING --> OBJ[(Object storage: original files)]
  U[Students and staff] --> SSO[DYU single sign-on]
  SSO --> WEB[Web app: same React frontend]
  WEB --> API[Search and content API: ACL filter before retrieval]
  API --> DB
  API --> RR[Reranker service]
  API --> GW[LLM gateway: campus-hosted or contract-protected model]
  GW --> CG[Citation guard + audit]
  MON[Monitoring, backups, evaluation runs] -.-> API
```

| Layer | Production choice (to evaluate with DYU IT) |
| --- | --- |
| Hosting | DYU data center or a DYU-approved cloud tenant; containers |
| Identity | DYU single sign-on (protocol to confirm with the Computer Center); roles from authoritative systems |
| Data | PostgreSQL with row-level security; pgvector; Chinese full-text via PGroonga or pg_bigm, or OpenSearch with a CJK analyzer |
| Ingestion | Python workers (parsing, OCR candidates such as PaddleOCR or Tesseract for Traditional Chinese, to be tested), queue-based |
| Models | Multilingual embedding model on the server; cross-encoder reranker; campus-hosted LLM or contracted API without training on DYU data |
| Integrations | LMS (only with a vendor API and DYU approval); library links; syllabus export |
| Governance | Review console, takedown workflow, audit log, retention policies (GOVERNANCE.md) |
| Quality | Nightly evaluation runs on a growing test set; dashboards for coverage and review turnaround |

**Rollout path (proposal):**
1. **Pilot:** one college (Engineering), opt-in lecturers, public and DYU-internal materials only.
2. **Expand:** add Management and Design and Arts, student contributions with library review.
3. **Restricted materials:** add course-restricted materials once SSO and enrollment data are approved.

---

## 4. Build order inside the prototype (dependencies)

```mermaid
flowchart LR
  D[Data schemas + validate] --> I[ingest]
  I --> E[embed + relate]
  I --> S[Search core: tokenize, BM25, understand]
  E --> H[Dense worker + fusion]
  S --> UI1[Search UI + filters]
  H --> UI1
  UI1 --> V[Resource viewer]
  D --> A[Explore / Course / Concept]
  H --> C[Contribute + Review]
  S --> P[Permission partitions + leak tests]
  UI1 --> X[Source excerpts: extractive, P0-16]
```

---

## 5. Development roadmap

### Competition sprint (11–18 Dec)

Updated in Phase 4. The day-by-day plan, the cut order and the never-cut list are in `docs/design/CLAUDE_CODE_HANDOFF.md` §11. In short:

| Day | Main work | Exit check |
| --- | --- | --- |
| Fri 11 | Phase 4 design ✅; scaffold, styles, fonts, i18n, app shell; schemas | Shell renders at 1280 and 390 in zh and en |
| Sat 12 | Ingest, embed, relate; BM25 and query understanding; Search page with lexical results | Q01–Q03 sensible in the UI |
| Sun 13 | Dense worker, fusion, single re-rank; source excerpts; search states; Home | Q01–Q04 end to end |
| Mon 14 | Viewer; Concept page; Explore; Course | S1 and S4 walkable |
| Tue 15 | Contribute; Review; permission partitions and leak tests; About; Settings | S5 walkable; leak tests pass |
| Wed 16 | My Space; Insights; phone layouts; palette; visual QA; evaluation run | 2:30 rehearsal |
| Thu 17 | Deploy; README; package; video with subtitles; slides | ZIP ≤ 9.5 MB |
| Fri 18 | Buffer and final checks | Submit by 18:00 Taiwan / 17:00 Bangkok |

### After the competition (roadmap, if pursued)
| Stage | Scope |
| --- | --- |
| Validate (Jan–Feb 2027) | Present to Academic Affairs and the Library; lecturer interviews; survey at scale; decide ownership |
| Pilot (one semester) | Production architecture subset (§3) for opt-in Engineering courses; SSO; review console; takedown process |
| Expand | More colleges; student contributions with library review; syllabus import; library integration |
| Mature | LMS connector, OCR, reranker, campus LLM, coverage analytics for curriculum review |

---

## 6. Working with Claude Code

**Updated in Phase 4:** use the full `CLAUDE.md` in `docs/design/CLAUDE_CODE_HANDOFF.md` §10. It replaces the rules below, which are kept for the record.

Phase 3 `CLAUDE.md` rules (superseded):
1. `docs/PROJECT_STATE.md` is the source of truth. Read it first, and update its decision log when a decision changes.
2. Never invent data:
   - Course names come only from `content/atlas/courses.json`.
   - Do not add real people's names.
   - Do not write performance numbers anywhere except `eval/results-*.md` generated by the harness.
3. Every new resource needs `provenance`, `license_id`, `access`, `external_ai_ok` and `ingest_allowed`. Run `npm run data:build` and `npm test` before finishing a task.
4. Never put API keys in code, the bundle or the repository. Use `.env.local` with the proxy only.
5. Label anything simulated in the UI, using the strings in GOVERNANCE.md §10.
6. Do not describe keyword matching as semantic. Use the mode indicator states exactly: "Keyword + concepts", "Hybrid".
7. Keep dependencies minimal. Ask before adding a package above 100 KB minified.
8. Use only cross-platform scripts: no bash-only commands, because the author uses Windows.

**Suggested session pattern:**
- One feature per session, following MVP_SCOPE.md ids, e.g. "Implement P0-03 per AI_ARCHITECTURE.md §5".
- Tests first for the search core, permissions and the citation guard.

---

## 7. Submission package (ZIP ≤ 10 MB)

### Size budget
| Item | Budget | Notes |
| --- | --- | --- |
| Presentation (PDF) | ≤ 1.8 MB | Export from the slide tool. Compress images; keep screenshots as JPEG. |
| Demo video (MP4) | ≤ 5.5 MB | ≈ 150 s at 1280×720, 15 fps, H.264 two-pass ≈ 240 kbps video + 48 kbps AAC mono (≈ 293 kbps total). See DEMO_PLAN.md §5. |
| Source code + manifests | ≤ 0.8 MB | `src/`, `scripts/`, `server/`, `tests/`, configs, `package.json`, `package-lock.json` |
| Data | ≤ 0.8 MB | `content/` + `public/data/` (vectors included, so no model run is needed) |
| Docs | ≤ 0.3 MB | This spec pack (Markdown only; ≈ 0.15 MB zipped) + README + LICENSES. `docs/design/screens/`, `assets/` and `tokens/` are excluded. |
| **Total** | **≤ 9.2 MB planned; 9.5 MB hard stop** | 0.5 MB safety margin below the 10 MB limit |
| Optional prebuilt `dist/` | ≤ 1.2 MB | **Only if** the measured total leaves room. Otherwise rely on the hosted URL plus build instructions. KaTeX adds about 1 MB of font files in three formats; keep only the `.woff2` files if `dist/` is included. |

**Always excluded** (enforced by the allow-list in `package-zip.ts`):
- `node_modules/` and build caches (`.vite`, `coverage`).
- `dist/`, unless budgeted.
- Model weights (`*.onnx`, `public/models/`).
- `.env*` except `.env.example`.
- `.git/`.
- Raw video and recordings.
- Unused images.
- Webfont files.
- `docs/design/screens/`, `docs/design/assets/`, `docs/design/tokens/` and `qa/`.
- OS files (`.DS_Store`, `Thumbs.db`).

### ZIP structure
```
DYU-Knowledge-Navigator.zip
├─ README.md               # 1-page guide: what's inside, how to run, demo URL, real vs simulated
├─ LICENSES.md             # content licenses, OpenStax and textbook records, public DYU sources, model, packages, fonts (in source/ too)
├─ presentation/DYU-Knowledge-Navigator.pdf
├─ video/DYU-Knowledge-Navigator-demo.mp4
└─ source/                 # repository from the allow-list, including docs/
```

### Reproducible install (README text)
1. Install **Node.js LTS**. The exact version is pinned in `source/.nvmrc`, and was tested on Windows 11.
2. In PowerShell:
   ```
   cd source
   npm ci
   npm run dev
   ```
   Open the printed address, usually http://localhost:5173.
3. On first semantic search, the browser downloads the embedding model once (≈ 135 MB with the tokenizer) and caches it. Without internet, the app runs in "Keyword + concepts" mode and says so.
4. Optional, fully offline: run `npm run fetch-model` once while online.
5. Optional, rebuild data: `npm run data:build`, then `npm run data:embed`, then `npm run eval`.
6. Fonts load from Google Fonts. Offline, the app uses system fonts and stays fully usable.

---

## 8. Final pre-submission checklist (18 Dec)
- [ ] `npm ci && npm run build && npm test` pass on a clean Windows checkout from the ZIP itself.
- [ ] The four brief queries and S1, S2 and S5 work on the hosted demo and locally.
- [ ] The leak test passes. No restricted text appears for P-LIN or P-GUEST.
- [ ] Every synthetic or simulated item shows its banner. The About page lists real versus simulated.
- [ ] Search the ZIP for secrets (`sk-`, `AIza`, `key=`) and personal data. There must be none. The build contains no LLM code (D-55).
- [ ] ZIP size ≤ 9.5 MB. The video and PDF open on another computer.
- [ ] The registration form's problem description is option C, pasted from DEMO_PLAN.md §6.
- [ ] Every screen in the video is in zh-TW or English completely, with no missing strings (the i18n test passes).
- [ ] The video has its zh-TW subtitles burned in and plays with sound on another computer.
- [ ] The evaluation results file reflects the latest run. The slides quote only those numbers.
