# PROJECT_STATE: DYU Knowledge Navigator 大葉知識導航

**Read this first.** It is the entry point and source of truth for the project, for people and for Claude Code.
Last updated: 2026-12-12 (implementation phase D-77, checkpoints A–C; AI enhancement D-78 done)

---

## 1. Snapshot

| Item | State |
| --- | --- |
| Competition | Da-Yeh University × D∞ Academy, "My AI Smart Campus Innovative Application Competition". Individuals or teams of 1–2 students; this is an individual entry (D-76). |
| Deadline | **Fri 18 Dec 2026, 23:00 Taiwan time (22:00 Bangkok).** Plan to submit by 18:00 Taiwan / 17:00 Bangkok. |
| Submission | Registration form plus one ZIP **≤ 10 MB** (presentation, video, source, other files). The form needs a ≤ 50-character description of a *campus administrative process issue*. Presentation length, video length, language and scoring rubric are not specified. |
| Product | **DYU Knowledge Navigator**: concept-first discovery of DYU academic material across courses, semesters and departments. It has three pillars (Discovery, Repository, Atlas) on one data model, plus governed student contributions. |
| Framing | Submitted under **Smart Campus Administration** (resource management, licensing, knowledge preservation, academic support), with **Smart Campus Life** as the student value |
| AI approach | Real in-browser hybrid retrieval (BM25 + multilingual embeddings) over a precomputed index, plus extractive source excerpts that quote the sources word for word, plus concept suggestions by meaning for contributions (D-78, same model). **No LLM in the competition build** (D-55); the guarded LLM layer stays designed for later. Works without any external AI service. |
| Interface | Traditional Chinese (zh-TW) by default, with a complete English interface (D-44) |
| Demo | English narration with burned-in zh-TW subtitles (D-52). Public static deployment approved (D-54). |
| Problem description | Option C (D-53): 課程教材與學習資源缺乏全校統一的管理、授權與檢索機制，跨課跨學期查找困難。 (37 characters) |
| Phase | Phase 1 ✅ · Phase 2 ✅ · Phase 3 ✅ · Phase 4 ✅ (design, 11 Dec) · **Build ✅ (12 Dec) · submission preparation done (D-74, video postponed) · implementation phase (D-77): P0 and P1 fixes and the AI enhancement (D-78) done; deck rebuild in progress** |
| Main demo (D-57) | 陳同學 asks 「照片太暗、對比度很低，怎麼讓細節變清楚？」 → 數位影像處理 and 色彩學 material; the Concept Atlas connects it to 統計學(一) and 工程數學 (three colleges). Semiconductor and accounting material remain as examples and regression tests. |
| Code | **App built and deployed** (repository izzud1308/dyu-knowledge-navigator, GitHub Pages: https://izzud1308.github.io/dyu-knowledge-navigator/). Every P0 feature and P1 Collections, Insights and Settings are built (build status below). Final QA: `docs/FINAL_QA_REPORT.md`. |

**Phase documents and design artifacts:**
- Phase 1, institutional research and system audit: https://claude.ai/artifact/U6ECyHPqHY3GKHgf2NF5mP
- Phase 2, product opportunity discovery: https://claude.ai/artifact/5e9EggEf5jpQTrvE7Z2UHp
- Phase 4, design canvas (19 screens and states): https://claude.ai/artifact/538oU3TQJztk7YDiD16joY
- Phase 4, design system 大葉知識導航 (tokens, components, brand book): https://claude.ai/artifact/YFaAtPCDh3SPX6XJd3jVp7

**Implementation phase checkpoints (D-77, D-78).** Resume from the first row that is not done.

| Checkpoint | Scope | State |
| --- | --- | --- |
| A | P0-1 to P0-5 in the product (participant, overflow, consent, AI labels, coverage), P1-4 error boundary, P1-5 enforcement note, P1-6 results-list accessibility; tests corrected to measure the requested width | Done 12 Dec: `npm test` 8/8, TypeScript, build, routes 138 views at 3 widths × 2 languages (only the deliberate 404 page is short), browser test, keyword and hybrid contribution E2E, axe 0 on 10 routes |
| B | P1-2/P1-3 held-out set, runner and results with browser query vectors | Done 12 Dec: `eval/results-heldout.md`, reproduced by `npm test` |
| C | §11 AI enhancement: at most two capabilities, each with its own evaluation | Done 12 Dec (D-78): concept suggestions by meaning built and evaluated; course suggestion by nearest resources rejected; viewer relations and concept relations deferred. `npm test` 12/12; keyword and hybrid contribution E2E |
| D | Deck rebuild (P0-5, P1-1, P1-2, §4): participant on slide 1, administrative workflow, keyword vs semantic, corrected claims | To do |
| E | Content review checklist, user-test protocol, QA report, audit and roadmap updates | To do |
| F | Full verification, ZIP, commit, push, live check | To do |

---

## 2. Spec pack index (the 19 Phase 3 deliverables)

| # | Deliverable | Where |
| --- | --- | --- |
| 1 | Final product definition | PRODUCT_SPEC.md §1 |
| 2 | Product requirements document | PRODUCT_SPEC.md (all) |
| 3 | Core product differentiation | PRODUCT_SPEC.md §2 |
| 4 | Feature priority matrix (P0, P1, P2, Future) | MVP_SCOPE.md §2–5 |
| 5 | Information architecture | PRODUCT_SPEC.md §8 |
| 6 | User roles and journeys | PRODUCT_SPEC.md §4–5 |
| 7 | AI architecture | AI_ARCHITECTURE.md §1–4, §6, §8–12 |
| 8 | Search and retrieval workflow | AI_ARCHITECTURE.md §5 |
| 9 | Knowledge Atlas architecture | AI_ARCHITECTURE.md §7; DATA_SCHEMA.md §3 |
| 10 | Database and metadata schema | DATA_SCHEMA.md |
| 11 | Demo dataset specification | DEMO_DATA_SPEC.md |
| 12 | Technology stack comparison | IMPLEMENTATION_PLAN.md §1 |
| 13 | Recommended prototype architecture | IMPLEMENTATION_PLAN.md §2 |
| 14 | Future university deployment architecture | IMPLEMENTATION_PLAN.md §3; AI_ARCHITECTURE.md §12 |
| 15 | Copyright and permission framework | GOVERNANCE.md |
| 16 | Evaluation plan | EVALUATION_PLAN.md |
| 17 | Development roadmap | IMPLEMENTATION_PLAN.md §5 |
| 18 | Competition demo plan | DEMO_PLAN.md |
| 19 | Updated decision log | This file, §3 |

**Phase 4 deliverables** (in `docs/design/`):

| Deliverable | Where |
| --- | --- |
| Design direction, principles and design system | DESIGN_SYSTEM.md; design system artifact |
| Design tokens | tokens/tokens.json, tokens.css, tailwind-theme.css, components.css |
| Navigation structure and routes | UI_SPEC.md §1 |
| Global search behavior and search result design | UI_SPEC.md §2, §4 |
| Document viewer design | UI_SPEC.md §5 |
| Explorer, course and Concept Atlas pages | UI_SPEC.md §6–8 |
| Contribution and review workflows | UI_SPEC.md §9–10 |
| My Space, Insights, Settings, About | UI_SPEC.md §11–13 |
| Phone layouts | UI_SPEC.md §14 |
| Cross-screen consistency rules | UI_SPEC.md §15 |
| Interface strings (zh-TW and English) | UI_COPY.md |
| Implementation handoff for Claude Code | CLAUDE_CODE_HANDOFF.md |
| Reference renders of every artboard | screens/ (19 PNG) |
| Demonstration strategy, dataset audit, search validation | DEMO_STRATEGY.md |
| Demo dataset text (drafted, needs human review) | `content/` (33 resources and records; R05, R08 and R11 are assembled with the data. Plus 3 submissions, atlas, personas, figure, sample PDFs) |
| Reference search implementation and test results | `harness/` (search, run, verify, embed), `eval/` (all runs) |

---

## 3. Decision log

**Status values:**
- **Adopted:** plan on it.
- **Proposed:** recommended; proceeds unless you object.
- **Needs you:** listed in §4.
- **Superseded:** replaced by a later decision.
- **Open:** waiting on evidence.

### Phase 1 (10 Dec)
| Id | Decision | Status now |
| --- | --- | --- |
| D-01 | Treat Uedu as an external platform, not DYU infrastructure | Adopted |
| D-02 | Do not rebuild AI tutoring, quizzes, notes or study groups | Adopted. A *limited* document assistant scoped to retrieved sources is allowed (D-26). |
| D-03 | Hand off literature and textbook search to the library | Adopted (P1 library hand-off) |
| D-04 | Center the gap on discovery across courses, semesters and departments | Adopted. Confirmation from IT, library and Uedu is still useful. |
| D-05 | Use only public DYU data as real data | Adopted |
| D-06 | Show TronClass, SIS and sign-on as labeled, simulated connectors | Adopted |
| D-07 | Use EE and semiconductors as the demo domain | Adopted. You confirmed it as primary; other colleges are included (D-31). |
| D-08 | Treat Chinese–English search as a differentiator | Adopted (P0 cross-language) |
| D-09 | Keep the assignment organizer and research discovery low priority | Adopted. Organizer scope set by D-25. |
| D-10 | Choose the primary theme after the concept decision | Superseded by D-21 |

### Phase 2 (10 Dec)
| Id | Decision | Status now |
| --- | --- | --- |
| D-11 | Recommend R: concept-first discovery (C1 built on C3) | **Adopted.** You approved it and named it DYU Knowledge Navigator. |
| D-12 | Primary theme Smart Campus Life; secondary Administration | **Superseded by D-21** |
| D-13 | Demo domain EE and semiconductors | Adopted (see D-07) |
| D-14 | Cross-language search built into R, not a separate product | Adopted |
| D-15 | Hand off to the library and Uedu rather than rebuild them | Adopted |
| D-16 | Move student contributions to the roadmap | **Superseded by D-24** |
| D-17 | Drop C2, C6, C7; keep C8 as Facility backup | Adopted (C8 is no longer needed as a backup) |
| D-18 | Run the six quick tests before writing the proposal | **Open.** No results reported yet (EVALUATION_PLAN.md §11). |

### Phase 3 (10 Dec)
| Id | Decision | Rationale | Status |
| --- | --- | --- | --- |
| D-19 | One platform, three pillars (Discovery, Repository, Atlas) on one data model; central promise "find knowledge without knowing where it is; it doesn't leave with graduates" | Your Phase 3 direction; avoids three half-products | Adopted |
| D-20 | AI level **B+**: real hybrid retrieval with precomputed embeddings in the browser; optional LLM off by default | Demonstrable without keys or credits; honest "semantic" claim; works offline | Adopted. The LLM layer is not in the competition build or the video (D-55). |
| D-21 | Submit under Smart Campus Administration; present student value as Smart Campus Life | The form asks for an administrative process issue; you asked to strengthen this angle | Adopted |
| D-22 | Stack: Vite + React + TypeScript static SPA, hash routing, Tailwind + shadcn/ui, Transformers.js `multilingual-e5-small` (q8) in a Web Worker, no backend | Simplest reliable option for Windows, Claude Code and a 10 MB ZIP | Adopted (pack approved 11 Dec), with D-40, D-47 and D-56 |
| D-23 | Retrieval: custom BM25 with `Intl.Segmenter` + bigrams; reciprocal-rank fusion; transparent boosts; no cross-encoder in the prototype | Explainable "why matched"; small; a reranker is too heavy for the browser | Adopted (pack approved 11 Dec) |
| D-24 | Student contributions **in the prototype**: six-step wizard, local processing, review → indexed | Your requirement; shows the ecosystem and governance | Adopted |
| D-25 | Organizer = collections with optional due date and checklist (P1); calendar (P2); full tracker (Future); no claims about official submission | Keeps the "organize" part of the loop without rebuilding the LMS | Adopted; designed in UI_SPEC.md §11 |
| D-26 | Document assistant scoped to retrieved passages; extractive by default; optional LLM with a code-level citation guard | Avoids a generic chatbot; no fabricated citations | Adopted in part: the extractive mode is P0 and shown automatically (D-43); the LLM mode is deferred (D-55) |
| D-27 | OpenStax resources become **link-only records** (no text, embeddings or prompts) | OpenStax pages forbid ingestion into LLM or generative AI offerings without permission | Adopted |
| D-28 | External AI receives only passages marked `external_ai_ok` (team CC BY content, CC BY-SA excerpts). Never NC, internal or restricted material. | License and privacy safety; free-tier providers may use inputs to improve their products | Adopted |
| D-29 | Restricted-access demo uses synthetic content only; client-side enforcement is labeled as a demonstration; partitions are loaded per persona | A static site cannot protect files; honesty | Adopted |
| D-30 | Atlas stored as relational JSON (future: PostgreSQL); no graph database | Small graph, 1–2 hop queries | Adopted |
| D-31 | Synthetic materials mapped to verified course names, with banners, placeholder instructors and simulated offerings. Content in Engineering, Management, and Design and Arts. International College at unit level. | Realistic search without inventing official material | Adopted |
| D-32 | 16 requested pages merged into 9 core screens plus Insights, Settings and About | Less navigation; search-first | Adopted; all 12 screens designed in Phase 4 |
| D-33 | Video: S1 + S4, S2, S5, plus a coverage view, ≈ 2:30 | Strongest real capabilities in the least time | Superseded by D-68 for the video structure; originally adopted, with D-43, D-50 and D-52 (DEMO_PLAN.md §2) |
| D-34 | ZIP plan ≈ 9.2 MB (video ≤ 5.5, PDF ≤ 1.8, source ≤ 0.8, data ≤ 0.8, docs ≤ 0.3); no model weights; `dist/` only if room | 10 MB limit with margin | Adopted |
| D-35 | Problem description: option A (48 characters) recommended; C as the strictly observed alternative | DEMO_PLAN.md §6 | **Superseded by D-53** (you chose C) |
| D-36 | Keep the MIT OCW excerpt (CC BY-NC-SA, not sent to external AI). Switch it to a link record if the team considers a prize competition commercial use. | Adds a credible open English source | Adopted (pack approved 11 Dec); the commercial-use question stays with the team (§4) |
| D-37 | Use a darker text shade of the green (e.g. #087B61) for small text and buttons; keep #098C6E for large accents | #098C6E reaches only 4.21:1 on white (below 4.5:1 for normal text) | Adopted (D-39) |

### Phase 4 (11 Dec)
| Id | Decision | Rationale | Status |
| --- | --- | --- | --- |
| D-38 | Visual direction "academic editorial + precise tool": serif page titles (Noto Serif TC), IBM Plex Sans and Noto Sans TC for the interface, a paper-and-ink palette built on DYU green, search as the centerpiece | Credible for a university, clearly more modern than the current site, and not a generic SaaS dashboard | Adopted |
| D-39 | Color tokens: jade (brand #098C6E; text and buttons jade-700 #087B61), ink neutrals, amber only for demo or synthetic content, pencil blue-grey only for AI suggestions, highlighter yellow only for matches; all pairs measured | One meaning per color; WCAG AA (DESIGN_SYSTEM.md §3.2) | Adopted |
| D-40 | Fonts load from Google Fonts at runtime (Plex Sans and Mono, Noto Sans TC, Noto Serif TC) with system fallbacks; no font files bundled | The serif titles and Plex need webfonts; Chinese fonts would break the ZIP budget; Google slices CJK fonts by unicode range. Changes the Phase 3 "system fonts only" row. | Adopted |
| D-41 | Navigation: top bar on desktop (no sidebar), bottom tab bar on phones, `/` or Ctrl K for quick search | Keeps the full 1280 width for results and the viewer; search one key away | Adopted |
| D-42 | Search filters as a chip bar above the results instead of a left facet rail | Leaves the side column for source excerpts and keeps excerpts readable at 1280 | Adopted |
| D-43 | Extractive source excerpts (來源摘錄) appear automatically on the results page: P1-01 Mode A becomes P0-16 | Your priority on source-grounded answers; shows real AI value with no generated text | Adopted |
| D-44 | Complete English interface: P1-07 becomes P0-17 | Your decision: zh-TW default with a complete English toggle | Adopted |
| D-45 | Viewer in three zones (page rail, document, info panel) with a match bar and a citation box | Evidence in context, with rights and provenance visible without scrolling | Adopted |
| D-46 | Explorer as Miller columns (college → unit → detail) | Shows the real structure of all 45 units in one view | Adopted |
| D-47 | Concept graph drawn with a fixed-slot layout (HTML + SVG), not React Flow; React Flow only if P2-06 (global map) is built | One-hop and two-hop graphs need no physics or library; smaller bundle; exact match to the design | Adopted |
| D-48 | Contribution wizard: AI suggestions shown as pencil (dashed) chips that the student confirms to ink (solid); the license step has no default and no AI suggestion | Makes human confirmation visible; license decided only by the student | Adopted |
| D-49 | Review as a split view (queue and detail) with a six-item checklist; one seeded flagged submission (SUB-SEED-01, 「期中考古題整理」) so integrity flags are visible | Shows governance without waiting for a bad upload; the seed is synthetic and never approved in the demo | Adopted |
| D-50 | Record the video with a 1280 × 720 viewport at 100% browser zoom (was 110–125%); sharpen with OS display scaling and editor zoom-ins | Browser zoom would switch to the narrower tablet layouts and differ from the design | Adopted |
| D-51 | Wordmark: 知 seal + 大葉知識導航 / DYU Knowledge Navigator; DYU's official logo and emblem are not used | Avoids implying an official service | Adopted |
| D-52 | Narration in English with burned-in Traditional Chinese subtitles | Your decision | Adopted |
| D-53 | Problem description: option C (37 characters) | Your decision; closest to the Phase 1 evidence | Adopted |
| D-54 | Public static deployment with synthetic, original and appropriately licensed open content only | Your decision; easiest for judges | Adopted |
| D-55 | No LLM in the competition build. Settings shows AI explanations as not enabled; About lists them as 未啟用. The Mode B design and the citation guard stay documented for later (F-14). | Your decision: prioritize hybrid retrieval and extractive, source-grounded answers | Adopted |
| D-56 | Use Radix primitives directly with the design-system CSS instead of shadcn/ui's pre-styled components | The design system ships its own component styles; shadcn/ui would add a second, conflicting token set | Adopted |

### Phase 4 revision: demonstration strategy (11 Dec)
| Id | Decision | Rationale | Status |
| --- | --- | --- | --- |
| D-57 | Main demo: the "photo too dark" image-enhancement thread with P-CHEN and the query 「照片太暗、對比度很低，怎麼讓細節變清楚？」. The MOSFET example becomes S6 (technical depth, regression). | Scored highest of 7 candidates (DEMO_STRATEGY.md §3). Understandable to any judge; one topic connects three colleges. Tested: top 3 R37, R31, R30, with three verbatim excerpts. | Adopted |
| D-58 | Smallest content additions: R37 (DIP slides + a computed figure), R38 (contribution sample), concepts K-HIST and K-ENHANCE, 4 curated edges, provenance `bibliographic`. R35 stays as a second sample for regression. | One resource on the topic was not enough; K-HIST bridges Statistics and Image Processing | Adopted |
| D-59 | Concept Atlas demo concept: 直方圖等化. The one AI-inferred edge is shown as illustrative until the build computes it. | Every node names its college; prerequisites are curated, textbook-standard relations | Adopted |
| D-60 | Multilingual demo: Linh asks "What is the difference between PVD and CVD?" | Tested (keyword + concept): the 3 listed results are Chinese slides (R09), a Chinese note (R10) and the bilingual glossary (R21), with 2 verbatim excerpts from R09; keeps engineering visible without repeating the main topic | Adopted |
| D-61 | Homepage: 4 tested examples from 4 programmes in 3 colleges; placeholder 「用自己的話問，或輸入概念、課程」 | Shows a university-wide platform and invites natural questions | Adopted |
| D-62 | Coverage demo: cross-college data, image and statistics table (plus the devices table); the coordinator persona is university-wide (simulated 教務處) | The administration story should cross departments | Adopted |
| D-63 | Search refinements found by testing are part of the design (AI_ARCHITECTURE.md §5.2a). `harness/search.mjs` is the reference implementation. | Removed false matches (曝光 → lithography; 調整 → accounting), noise bigrams, and record length bias | Adopted |
| D-64 | PDF text must be normalized (NFC, then NFKC on CJK radical blocks) | Chrome-made PDFs gave radical look-alikes for 11 common characters | Adopted |
| D-65 | Formats: MVP = Markdown or text (build) and born-digital PDF (uploads). PPTX and DOCX are feasible (prototype) but future. Scanned PDF and binary PPT are not supported. | Do not claim untested formats | Adopted |
| D-66 | Schedule weekdays corrected: 11 Dec 2026 is a Friday (Fri 11 … Fri 18) | The Phase 3 table was off by one day | Adopted |
| D-67 | Listing rule: a result is listed only if a passage can show why it matched (concept, curated part, query word, or hybrid sim ≥ τ); why-signals show words, not bigrams; coverage counts follow the viewer's permissions | Before it, alias bigrams listed unrelated resources (物理 in 半導體物理 for the PVD question), and the coverage table counted course-restricted R14 against UI_SPEC §12. No check changed (84 / 90) | Adopted |
| D-68 | Final demonstration structure: deep dive A (陳同學, dark photo) plus three short demonstrations: business (unusual transactions → Python course), engineering (Linh, PVD vs CVD), design (signed-out visitor → English AI-interface checklist). Core message "One University. Every Discipline. One Search." Replaces D-33's video structure | Second review on 11 Dec: everyday accounting questions rank the right passage first but fail the evidence gate in keyword mode (E-ACC1–3), so A stays primary; the three supporting queries pass every check (DEMO_STRATEGY.md §9) | Adopted |
| D-69 | Hybrid retrieval tested: multilingual-e5-small q8, RRF k = 60, evidence threshold τ = 0.86 (calibrated on 4 positive and 8 negative development queries, English and Chinese). The video is recorded in hybrid mode; the business demonstration becomes 「公司付了這個月的水電費，帳要怎麼記？」 with 「怎麼找出帳上金額異常的交易？」 as the no-model fallback | Hybrid passes 117 / 124 checks against 110 for keyword mode, fixes the everyday questions (C-IMG1, E-ACC1–3, E-UX1) and keeps 0 leaks; regressions Q02 and the 記帳 expansion are documented (DEMO_STRATEGY.md §7.4, §9.7) | Adopted |
| D-70 | App build started (repository `dyu-knowledge-navigator`): `harness/search.mjs` split into `src/search/core.mjs`, run unchanged by the app and the harness; embedding Web Worker that downloads the pinned model files itself, checks size and sha256, caches them and loads Transformers.js with remote downloads off; ONNX Runtime served with the site (no CDN); every text embedded one per call; τ kept at 0.86 after recalibration on browser vectors (0.85 rejected: it lists R20 投影片 5 for the main demo); phones reporting under 4 GB of memory, or Save-Data, start in keyword + concept mode. Copy: `ref.slide`/`ref.page` without the total, new `ref.of`, `lang.content.*`, `concept.card.parts`, `dev.notBuilt` (placeholder, remove before submission); About privacy text no longer names jsDelivr | Browser validation (DEMO_STRATEGY.md §7.7): q8 vectors depend on their batch; browser and Node vectors differ slightly; the tab reaches about 1.1 GB with the model loaded | Adopted |
| D-71 | The semantic model downloads only after the user agrees (「啟用語意搜尋？」 card on Home and Search, or Settings). A model already in the browser cache loads by itself; keyword + concept search works the whole time. Model status separates downloading (real bytes) from preparing (loading from the cache). UI_COPY.md gains a 'Build additions (D-71)' table (viewer fields, citation format, consent, singular excerpt notes, passage 'show more', all-rights badge) | 135 MB is a large unasked download on metered or phone connections, and the loaded model needs about 1 GB of tab memory (DEMO_STRATEGY.md §7.7); live QA on 11 Dec showed 「下載中 100%」 while loading from the cache. Supersedes UI_SPEC.md §2 'the download starts when the first page is idle' | Adopted |
| D-72 | Contribution and review built: R38 is created from the real sample PDF (pdf.js in the browser), suggestions are dictionary aliases and shared course concepts, the reviewer approves with the six-item checklist, and approval rebuilds the index (and embeds the new passages one per call when the model is ready). The semantic duplicate threshold is 0.97, not 0.92; the TF-IDF placeholder keeps 0.92. The explorer lists all 45 units from DYU's overview (`content/atlas/units_overview.json`); course relations and unit sources are written from DEMO_DATA_SPEC.md §3–4 | e5 scores are compressed: different notes on the same topic score 0.91–0.93 and would all be flagged at 0.92, while a copy missing a line scores 0.98 (measured 11 Dec). End-to-end run: after approval the note is first for Q23 and second for Q24 in keyword mode, first for Q24 in hybrid mode (`eval/e2e-contribute*.json`) | Adopted |
| D-73 | Consistency pass against MVP_SCOPE and UI_SPEC (12 Dec): My Space renames collections and changes or clears due dates (UI_SPEC §11); Insights filters by unit, semester and access, and every count and gap follows the filters (§12); Settings adds the result-language preference (a stable reordering of results, not a filter), text size and clearing history and collections (§13); About explains the five search steps; each Explore unit shows where its course names come from (§6). The browser hybrid regression is reproducible from committed files: `eval/browser-query-vectors.json` + `public/data/vectors.bin` → `scripts/assemble-vectors.mjs` → `npm run eval:hybrid` (116 / 124, also in `npm test`). An approved note's passage vectors are saved with the submission, and hybrid searches wait until every passage has a vector, so a new note is never ranked without one (Q23 and Q24 list the note first in both modes). | 12 Dec |
| D-74 | The explanatory video is postponed to a separate stage (12 Dec). This stage delivers the presentation (12 slides, PPTX with speaker notes and PDF ≤ 1.8 MB), the source ZIP, the deployed site and `docs/FINAL_QA_REPORT.md` as separate files. The final submission ZIP (presentation, video, source, ≤ 10 MB, IMPLEMENTATION_PLAN.md §7) is assembled once the video exists. DEMO_PLAN.md keeps the video script and production specification. | 12 Dec |
| D-75 | Content and copyright review (12 Dec). The open-licensed excerpts R05 (MIT OCW) and R08, R11 (Wikipedia) were never assembled, so the demo holds no third-party text: only team-written content plus four records (R16, R17 textbooks; R27, R36 OpenStax links). R36's book is CC BY-NC-SA 4.0 (OpenStax page checked), not CC BY 4.0; R27 and R36 now link to openstax.org. About's source list and its real-or-simulated rows match the build (AI-inferred concept relations: not enabled; contribution suggestions come from the glossary). `LICENSES.md` lists content, records, public sources, the model, packages and fonts. The review page no longer says the build will switch to vectors. | 12 Dec |
| D-76 | **Individual entry** (12 Dec): one participant, Izzudin Priyambodo, Electrical Engineering, Da-Yeh University (the poster allows 1–2 students). The student ID goes on the registration form, not on the public site or repository. The product still says "the team" and the About page and deck still show placeholders (checked on `main` e47dd21 and the live site). **Independent audit** (`FINAL_INDEPENDENT_AUDIT.md`, `IMPROVEMENT_ROADMAP.md`): on 37 new held-out questions, hybrid search puts a right answer in the top 3 for 18 of 25 and keyword mode for 11 of 25, and neither answers any of 11 off-topic questions; English → Chinese works only through the glossary (2 of 7); FINAL_QA_REPORT's "no overflow at 390 × 844" is refuted for Home (the test cannot detect it under mobile emulation); several rule-based features are labelled AI. No changes are made until the participant prioritises the roadmap. | 12 Dec |
| D-77 | **Implementation phase** (12 Dec, from e47dd21). **P0:** participant information (About: name, department, university, individual entry; the student ID is not in the repository or on the site); every "team" reference in the product, content notes and documents now names the author (historical decision rows unchanged); phone and tablet overflow fixed in the layout (Home atlas preview, query chips and mode line, top bar at 768–1099 px, course actions, My Space to-do input), and the route and browser tests now measure overflow against the requested viewport width (under mobile emulation the old check compared the page with itself); the consent card leads with the benefit, then the 135 MB download and memory, and the weak-results state offers semantic search when it is off (explicit consent kept, nothing downloads by itself); AI labels corrected: glossary suggestions are 「詞表比對」, course relations are 「依共同概念計算」, the AI-inferred legend is gone because no such edges exist; the weak state counts 3 colleges and 19 courses from the data. **P1:** bilingual error boundary with reload and home actions; About explains that permissions are enforced in the browser and that production needs server-side enforcement; the results list passes axe (listitem wrappers; 0 violations on 10 routes); held-out set `eval/heldout.json` and runner `harness/heldout.mjs` (`npm run eval:heldout`, reproduced by `npm test`), with query vectors made by the app's worker in Chrome: hybrid puts a right answer in the top 3 for 18 of 25, keyword mode 11 of 25; off-topic N01–N11 answered 0 of 11 in both modes; the edge case B01 is answered wrongly by both and is reported separately. Search core, model, τ and evidence gate unchanged. | Adopted |
| D-78 | **AI enhancement beyond search** (12 Dec, implementation brief §11): one capability built, others measured and not built. **Built:** concept suggestions by meaning in the contribution wizard (step 3) and in Review, only when the user has turned on semantic search: pages split into paragraph-sized segments, embedded in the existing worker, compared with 39 precomputed concept vectors (`scripts/embed-concepts.mjs`, `public/data/concept-vectors.json`, 80 KB); floor 0.87, margin 0.05, at most 3, chosen on a dev split by rules fixed in advance (`src/ai/config.ts`). **Evaluation** (`eval/results-ai.md`, `docs/AI_ENHANCEMENT_REPORT.md`, reproduced by `npm test`): on 16 everyday-wording test texts the expected concept is suggested for 9 (glossary 0 by construction); 0 of 4 off-topic texts get a suggestion; on 18 test resources the suggestions are more precise but find fewer curated tags than the glossary (0.765 / 0.667 against 0.661 / 1.0), and together they add 3 suggestions, none correct; Chrome and Node agree on 24 of 24 fixtures; the sample PDF gets 3 suggestions in 1.5 s, one of them wrong (生成式 AI). **Rejected:** course suggestion by nearest resources (2 of 16 right first, against 11 of 16 for the shipped rule). **Deferred:** related resources by meaning in the viewer; AI-inferred concept relations. No new model, host or package; search pipeline unchanged. Also fixed, found by new checks of the wizard with a file loaded: the course select overflowed step 3 at 390 px in English; the type and language selects had no accessible name; the step 2 text preview could not be scrolled by keyboard; Review's tab triggers pointed to a missing panel (axe now 0 on steps 1–6, done and Review); an attestation stored the wrong checkbox (no visible effect, all three are required). | Adopted |

---

## 4. Confirmed decisions and open items

**Confirmed by you at the start of Phase 4 (11 Dec):**
1. **Interface language:** zh-TW by default, with a complete English interface (D-44).
2. **Narration:** English, with Traditional Chinese subtitles (D-52).
3. **LLM:** kept disabled. The build prioritizes hybrid retrieval and extractive, source-grounded answers (D-43, D-55).
4. **Public demo:** yes, as a static site with synthetic, original and appropriately licensed open content (D-54).
5. **Problem description:** option C (D-53).

**Resolved 11 Dec:** the embedding model now downloads (huggingface.co → us.aws.cdn.hf.co, both allowed). Size and sha256 verified; hybrid retrieval tested in Node with τ = 0.86 (DEMO_STRATEGY.md §7.4), then in the app's worker in headless Chrome: first download, cache, failures, τ recalibrated on browser vectors (§7.7).

**Build status against MVP_SCOPE.md (12 Dec, after the consistency pass D-73; repository izzud1308/dyu-knowledge-navigator, deployed by GitHub Actions to GitHub Pages):**

| Id | Feature | State | Where |
| --- | --- | --- | --- |
| P0-01 | Global search, `/` and Ctrl/⌘ K from any page | Built (the full command palette is P1 polish, not built) | Home, Search, App shortcut |
| P0-02 | Understanding chips | Built: concept chips can be removed and restored (core option `exclude`, harness unchanged) | Search |
| P0-03 | Hybrid retrieval with filters | Built; tested in Node and Chrome (DEMO_STRATEGY.md §7.4, §7.7) | Search |
| P0-04 | Passage results, exact unit, why matched | Built; Save, Cite, Similar work | Search |
| P0-05 | Cross-language retrieval | Built | Search |
| P0-06 | Resource viewer | Built: slide/page, match bar, figures, zoom, find, citation, info/rights/related, restricted and link-only variants | `#/r/:id` |
| P0-07 | Repository browse with facets | Built (type, semester, language, source type; unit from Explore) | Search, empty query |
| P0-08 | Contribution wizard | Built; sample PDF extracted in the browser; concept suggestions by meaning when the model is on (D-78) | `#/contribute/:step` |
| P0-09 | Review → approve → indexed | Built; end-to-end test `npm run test:e2e` (keyword) and `--hybrid`: the approved note is first for Q23 in both modes and for Q24 in hybrid (second in keyword mode, as UI_SPEC expects) | `#/review` |
| P0-10 | Explore hierarchy | Built: all 7 colleges and 45 units (official overview); each unit shows the source of its course names | `#/explore` |
| P0-11 | Course page | Built | `#/course/:id` |
| P0-12 | Concept page and graph | Built (fixed slots; no AI-inferred concept edges exist in the data yet) | `#/concept/:id` |
| P0-13 | Permissions and restricted stubs | Built in search, viewer, course, coverage; leak tests pass | — |
| P0-14 | Labels and About | Built; participant and browser-enforcement note (D-77) | `#/about` |
| P0-15 | Persona switcher and demo reset | Built | Top bar, Settings |
| P0-16 | Source excerpts | Built | Search |
| P0-17 | zh-TW and English | Built for every screen; 677 keys in both dictionaries (test) | — |
| P1-02 | Related resources | Built by shared concepts (not by embeddings) | Viewer |
| P1-03 | Search history and suggestions | History built; type-ahead suggestions not built | My Space |
| P1-04 | Collections | Built (3 seeded): save, rename, due date (change or clear), checklist, export | `#/me` |
| P1-05 | Library hand-off | Partial: OpenStax records open the book on openstax.org (D-75); the two textbook records have no library catalogue link yet | Viewer |
| P1-06 | Curriculum coverage | Built (coordinator): unit, semester and access filters drive the totals, tables, gaps and pending list; restricted resources are counted only as 「另有 n 份修課限定資源，不計入」 | `#/insights` |
| P1-08 | Settings | Built: language, result-language preference (reorders, does not filter), semantic model, low-memory and data-saver, text size, clear history and collections, demo reset | `#/settings` |
| P1-09 | Responsive baseline | Built for every screen; every route checked at 1280 × 720, 820 × 1180 and 390 × 844 (emulated) in both languages, overflow measured against the requested width (D-77) | — |

**Still to do (before the final ZIP):** the rebuilt deck with the participant on slide 1 (D-77); the video (D-74) with a demo reset in the recording browser first; a real-phone check, Safari and Firefox; the human technical review of `content/`; the author's choice of a license for the project code (LICENSES.md §1). Not built and out of scope for this round (P1 polish): the full command palette, type-ahead suggestions, library catalogue links for textbook records, AI-inferred concept edges.

**Still open (not blocking the build):**
- Human technical review of the drafted demo text (`content/`), by subject.
- Participant information: done (D-76, D-77). About shows name, department and university; only slide 1 of the deck adds the student ID.
- The Chinese product name: 大葉知識導航 is used throughout the design. Say if you want a different name before the build reaches the About page.
- Results of the Phase 2 quick tests (D-18), if you ran any.
- One verified International College course name, if you want content there.

---

## 5. Recommended final prototype scope (summary)

- **P0, must work in the demo:**
  - Global search with visible query understanding.
  - Extractive source excerpts on the results page (P0-16).
  - Complete zh-TW and English interface (P0-17).
  - Hybrid multilingual retrieval with filters.
  - Passage results with exact page or slide and "why matched".
  - Resource viewer with math.
  - Repository browse.
  - Explore, Course and Concept pages, with a provenance-labeled prerequisite graph.
  - Contribution wizard → review → indexed.
  - Permission-partitioned index with restricted stubs.
  - Real versus simulated labels and an About page.
  - Persona switcher.
- **P1, if on schedule:**
  - Related resources.
  - Collections with due date and checklist.
  - Library hand-off.
  - Curriculum coverage view.
  - Settings.
  - Responsive layout.
- **Simulated and labeled:** login and roles, TronClass/lecturer publishing, access requests, reviewer identity, persistence beyond this browser.
- **Not built:** real authentication, backend, OCR, PPTX/DOCX parsing, image search, analytics, LLM explanations (deferred, D-55).

Details: MVP_SCOPE.md.

---

## 6. Phase 4 design and handoff to the build

**Design in one paragraph:**
- An academic, editorial look with the precision of a tool: serif page titles, a calm paper background, DYU green used sparingly for actions and the current item.
- Search is the centerpiece. The results page shows what the system understood, why each passage matched and the exact slide or page, with the source excerpts panel beside the results.
- Trust is made visible with two visual languages:
  - Amber marks demo, synthetic and simulated content.
  - Pencil (dashed blue-grey) marks AI suggestions until a person confirms them in ink.

**Where it lives:**

| What | Where |
| --- | --- |
| Live design canvas (Core, More, States, Parts pages) | https://claude.ai/artifact/538oU3TQJztk7YDiD16joY |
| Design system artifact (tokens, 18 component previews, brand book) | https://claude.ai/artifact/YFaAtPCDh3SPX6XJd3jVp7 |
| Specifications, tokens, renders | `docs/design/` (index in §2) |

**Start the build with** `docs/design/CLAUDE_CODE_HANDOFF.md`. It has the setup, the component contract, the build order, QA steps, the updated `CLAUDE.md` and the 11–18 Dec schedule.

**Changes Phase 4 made to Phase 3 documents:**
- MVP_SCOPE.md: P0-16 and P0-17 added; P1-01 split; F-14 added.
- PRODUCT_SPEC.md: S2, FR-D8, FR-X5, FR-X6 and §8 updated.
- AI_ARCHITECTURE.md: §2, §6, §8 and §11 updated for D-43 and D-55.
- IMPLEMENTATION_PLAN.md: libraries, layout, build order, schedule, packaging and README text.
- DEMO_PLAN.md: script with English narration and zh-TW subtitles, recording setup, subtitle specification, option C.
- DEMO_DATA_SPEC.md: SUB-SEED-01, seeded collections, author display rule.
- DATA_SCHEMA.md: short badge labels.
- GOVERNANCE.md: §4, §5, §6 and §10 aligned with D-55 and the Phase 4 strings.
- EVALUATION_PLAN.md: source excerpt checks; the citation guard tests move with the LLM mode.

---

## 7. ID conventions
| Prefix | Meaning | Defined in |
| --- | --- | --- |
| `P0-xx`, `P1-xx`, `P2-xx`, `F-xx` | Features by priority | MVP_SCOPE.md |
| `FR-xx` | Functional requirements | PRODUCT_SPEC.md §6 |
| `S1`–`S5` | User scenarios | PRODUCT_SPEC.md §5 |
| `COL-`, `U-`, course ids (e.g. `SEMI-DEVPHY`) | Institutional records | DEMO_DATA_SPEC.md §3–4 |
| `K-xxx` | Concepts | DEMO_DATA_SPEC.md §5 |
| `R01`–`R36` | Demo resources | DEMO_DATA_SPEC.md §6 |
| `P-xxx` | Fictional personas | DEMO_DATA_SPEC.md §8 |
| `Q01`–`Q22` | Test queries | EVALUATION_PLAN.md §2 |
| `SUB-xx` | Submissions (runtime; `SUB-SEED-01` is seeded) | DEMO_DATA_SPEC.md §8 |
| `D-xx` | Decisions | This file §3 |

---

## 8. Open risks
| Risk | Level | Mitigation |
| --- | --- | --- |
| 7-day build for 1–2 people | High | Strict P0; cut order fixed (CLAUDE_CODE_HANDOFF.md §11); submit a day early |
| Complete English interface adds work | Medium | Every string is already written (UI_COPY.md); a key-parity test catches gaps |
| Google Fonts blocked on the judges' network | Low | System font fallbacks, checked during QA (CLAUDE_CODE_HANDOFF.md §8) |
| Model download fails on the judges' network | Medium | Graceful "Keyword + concepts" mode; `fetch-model` for offline; the video as backup |
| Synthetic content mistaken for official material | Medium | Banners, About page, placeholder instructors, narration line at the close |
| Technical errors in authored content | Medium | Reference formulas and a subject review by a teacher (DEMO_DATA_SPEC.md §9; checklist in CONTENT_REVIEW_CHECKLIST.md) |
| Problem need not evidenced at DYU | Medium | Run the survey and quick tests; present results only as collected |
| Judges see overlap with Uedu or NotebookLM | Medium | Differentiation table and prepared answers (DEMO_PLAN.md §7) |
| License misstep with open content | Low–medium | Handling rules (DEMO_DATA_SPEC.md §7); OpenStax link-only; validation rules |

---

## 9. How to resume

- **In a new chat:** share this file and say which phase to run.
- **In Claude Code:**
  - Put the pack in `docs/`, with the Phase 4 files in `docs/design/`.
  - Create `CLAUDE.md` from CLAUDE_CODE_HANDOFF.md §10.
  - Work feature by feature using MVP_SCOPE.md ids.
- **When a decision changes:** add a new `D-xx` row and mark the old one Superseded. Never delete rows.
