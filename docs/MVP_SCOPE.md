# MVP Scope and Feature Priority Matrix

Status: Phase 3 recommendation, updated in Phase 4 · Date: 2026-12-11
Scale: Complexity S ≈ under half a day, M ≈ 1 day, L ≈ 2+ days for one developer working with Claude Code.

## 1. Recommended final prototype scope

Build **one coherent search-first platform**. It does three things:

- **Real hybrid retrieval in the browser** over a curated corpus of 36 resources and ≈ 230–250 passages (220 measured on the 33 authored so far). Both legs are tested in Node on the demo corpus (DEMO_STRATEGY.md §7.4); browser performance is measured in the build.
- **Real ingestion and indexing of student contributions** through a lightweight review loop.
- **A Knowledge Atlas** built from verified DYU course names, with relationships whose provenance is visible.

**No LLM is used in the competition build** (D-55). "Why this matched" and the source excerpts are computed, not generated.

| Must be real in the demo | May be simulated, but must be labeled |
| --- | --- |
| Query understanding, BM25, multilingual embeddings, fusion, filters | DYU login, roles and personas |
| Exact page and slide citations from the corpus | TronClass or lecturer publishing (restricted items) |
| Cross-language retrieval | Reviewer identity and notifications |
| Contribution: text extraction, AI suggestions, duplicate check, indexing after approval | Persistence beyond this browser |
| Concept pages and course pages built from the data files | "Request access" for restricted items |
| Permission filtering before retrieval (demonstration level) | Library catalog availability (links are real; holdings are not checked) |

The organizer stays light: **collections with optional due dates** (P1). There is no assignment tracker in the MVP.

---

## 2. P0: essential demonstrable features

| ID | Feature | Purpose | User value | Required data | AI involvement | Complexity | Real or simulated | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P0-01 | Global search (Home and header; `/` or Ctrl+K reaches it from any page; the full command palette is P1 polish) | Entry point to everything | One box for any concept | Concept and course names | None | S | Real | Data files |
| P0-02 | Query understanding chips | Make the AI's interpretation visible and editable | Trust; quick refinement | Concept aliases (zh/en), type keywords | Rule-based linking with the Atlas dictionary; language detection | M | Real | P0-12 data |
| P0-03 | Hybrid retrieval with filters | Core innovation: find by meaning, across courses, semesters and departments | Finds material without knowing file, course, lecturer or semester | Chunks, BM25 index, precomputed embeddings | **Multilingual embeddings** (in browser) plus BM25 and reciprocal-rank fusion | L | Real | Ingest and embed scripts |
| P0-04 | Passage results with exact page/slide and "why matched" | Show evidence, not just files | Lands on slide 9, not a 60-page PDF | Chunk to page/slide mapping | Deterministic signal explanation (no LLM) | M | Real | P0-03 |
| P0-05 | Cross-language retrieval | Serve international students | Ask in English, find Chinese slides | Bilingual concept aliases | Multilingual embeddings plus concept expansion | S (on top of P0-03) | Real | P0-03 |
| P0-06 | Resource viewer | Read the evidence in context | Page navigation, highlighted passage, rendered math | Page and slide content (Markdown + LaTeX) | None | M | Real | Data files, KaTeX |
| P0-07 | Repository browse (empty query plus facets) | Make the repository pillar visible | Browse by course, semester, type | Resource metadata | None | S | Real | P0-03 UI |
| P0-08 | Contribution wizard | Show how the ecosystem grows | Share a note in two minutes, with rights recorded | Uploaded file; concept dictionary | **Concept, course and type suggestions** (alias matching plus embedding similarity); duplicate detection | L | Real in browser; storage simulated | P0-03 engine |
| P0-09 | Review queue and approve → indexed | Governance; administration theme | Quality and rights checked by a human | Submission records | Shows AI flags; the decision is human | M | Real in browser; reviewer identity simulated | P0-08 |
| P0-10 | Explore hierarchy | Show university-wide scope | Browse all 7 colleges and verified units | Overview units and verified courses | None | S | Real (official public data) | Data files |
| P0-11 | Course page | Connect courses, concepts and resources | See what a course covers across semesters | Courses, offerings, resources | Shows AI-inferred concept links (labeled) | M | Real data; offerings simulated | P0-10 |
| P0-12 | Concept page and neighborhood graph | Atlas pillar; prerequisites | "What do I need first, and where is it taught?" | Concepts, edges with provenance | Shows AI-inferred edges (dashed, labeled) | M | Real data; edges curated or AI-inferred | Graph component |
| P0-13 | Permission-aware index and restricted stubs | Prove governance in the architecture | Trust from lecturers and staff | Access level per resource | None | S | Demonstration-level enforcement in the client | Data validation |
| P0-14 | Transparency labels and "About this demo" | Honesty | Judges see what is real | Provenance fields | None | S | Real | Data files |
| P0-15 | Persona and role switcher, plus demo reset | Run S1, S2 and S5 in one demo | Smooth demo | Personas JSON | None | S | Simulated (labeled) | None |
| P0-16 | **Source excerpts** (來源摘錄) on the results page, from P1-01 Mode A (D-43) | Source-grounded answers without generation | Key sentences quoted word for word, each with its source and exact page | Top permitted passages | Sentence scoring by term overlap, re-scored by embedding similarity when available | M | Real | P0-03, P0-13 |
| P0-17 | **Complete zh-TW and English interface**, from P1-07 (D-44) | Local judges and international students | Every page, button and message in both languages | String tables (UI_COPY.md) | None | M | Real | — |

## 3. P1: supporting prototype features

| ID | Feature | Purpose | User value | Required data | AI involvement | Complexity | Real or simulated | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P1-01 | ~~Ask these sources~~ **Split in Phase 4:** the extractive mode became P0-16; the LLM mode is deferred (F-14, D-55) | — | — | — | — | — | — | — |
| P1-02 | Related resources | Discovery beyond the query | "More like this" across courses | Embeddings | Embedding similarity | S | Real | P0-03 |
| P1-03 | Search history and suggestions | Convenience | Re-run searches | Browser storage | None | S | Real (local) | — |
| P1-04 | **Collections with optional due date and checklist** (light organizer) | Organize and preserve knowledge personally | Group passages for an exam or assignment | Browser storage | None | S–M | Real (local) | P0-04, P0-06 |
| P1-05 | Library hand-off | Legal access to textbooks | Opens DYU catalog or Summon with the query | Textbook metadata; URL patterns | None | S | Real links; holdings not checked | — |
| P1-06 | **Curriculum coverage view** (Insights) | Administration theme | Coordinators see which courses teach which concepts | Course–concept links | Shows AI-inferred mappings, labeled | M | Real data; mapping partly AI-inferred | P0-11, P0-12 |
| P1-07 | ~~zh-TW / EN interface~~ **Moved to P0-17** (D-44) | — | — | — | — | — | — | — |
| P1-08 | Settings panel | Control and transparency | Language, persona, semantic status, reset; AI explanations shown as not enabled | — | Shows model status | S | Real | — |
| P1-09 | Responsive baseline | Usable on a phone | Mobile access | — | None | M | Real | Phase 4 design |

## 4. P2: optional (only if P0 and P1 are solid)

| ID | Feature | Purpose | User value | Required data | AI involvement | Complexity | Real or simulated | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P2-01 | Compare two sources | Deeper study | Two explanations side by side | Passages | Shared and unique concepts; an LLM difference summary only after F-14 | M | Real | P0-16 |
| P2-02 | Formula-token search | Engineering need | Find `V_T`, `\phi_F` expressions | LaTeX in content | Deterministic LaTeX tokenizer | M | Real on authored content | P0-03 |
| P2-03 | Figure search via captions | Diagrams | Find circuits and figures | Figure captions | Embeddings over captions | S | Real on captions only | P0-03 |
| P2-04 | Calendar view of collection due dates | Light planning | See upcoming study goals | Collections | None | S | Real (local) | P1-04 |
| P2-05 | Report → takedown request | Governance completeness | Flag problematic content | — | None | S | Simulated | P0-09 |
| P2-06 | Global atlas map | Wow factor | See the whole concept graph | Concepts, edges | None | M | Real data | P0-12 |
| P2-07 | Export a collection (Markdown/PDF) | Keep study packs | Offline study | Collections | None | S | Real | P1-04 |

## 5. Future development (needs DYU partnership, permissions or infrastructure)

| ID | Feature | Why it is future | Dependencies |
| --- | --- | --- | --- |
| F-01 | DYU single sign-on and real roles | No SSO found in Phase 1; needs IT approval | DYU Computer Center |
| F-02 | TronClass connector and lecturer opt-in publishing portal | No public API found; needs DYU and vendor agreement | DYU Academic Affairs, vendor |
| F-03 | Server-side access control, audit log and retention | Client-side filtering is not security | Backend, DYU policy |
| F-04 | OCR for scanned documents (Traditional Chinese) | Models are heavy; quality needs testing | Server ingestion |
| F-05 | Formula OCR and diagram understanding | Experimental; needs a GPU or a vision-language model | Server, evaluation |
| F-06 | Image embeddings for visual search | Large models | Server |
| F-07 | Cross-encoder reranker | ~hundreds of MB; server-side | Server |
| F-08 | Campus-hosted or contract-protected LLM | Privacy for real student and lecturer content | DYU IT, budget |
| F-09 | Bulk syllabus import | Needs DYU permission and a data export | Academic Affairs |
| F-10 | Library integration (reading lists, holdings, link resolver) | Needs library cooperation | DYU Library |
| F-11 | Uedu hand-off via its public API or MCP | Partnership; DYU adoption unverified | Uedu developer |
| F-12 | Full assignment organizer | Low novelty; no official submission integration will be claimed | — |
| F-13 | Usage analytics and evaluation dashboard | Needs consent and privacy review | DYU policy |
| F-14 | LLM explanations of retrieved sources (AI_ARCHITECTURE.md §6 Mode B, with the citation guard) | Deferred by D-55; needs a privacy review and a campus-hosted or contract-protected model | F-08 |

---

## 6. Evaluation of the requested lightweight organizer

**Decision:** ship **Collections with an optional due date and checklist** as P1. A calendar view is P2. A full assignment tracker is future work.

| Option | Value | Complexity | Fit with the product | Decision |
| --- | --- | --- | --- | --- |
| Personal assignment tracking | Medium | M | Weak: duplicates TronClass and Uedu to-do lists | Future |
| Deadline calendar | Low–medium | S on top of collections | Fine as a view | P2 |
| Course-linked task lists | Medium | S | Good when attached to a collection | Part of P1-04 (checklist) |
| **Saving materials to assignments** | **High**: preserves found knowledge | S | **Strong**: it is "organize" in the discover → organize loop | **P1-04** |
| Personal study planning | Medium | M | Drifts toward an LMS | Future |

A collection named *"Electronics II midterm"* with a due date, three saved slides and a checklist covers the student need without claiming any integration.

## 7. Evaluation of the limited AI document assistant

**Decision (updated in Phase 4):** the extractive mode is P0-16 and runs automatically on every search, scoped strictly to passages that Navigator retrieved. There is no free chat and no general knowledge. The LLM mode is deferred (F-14, D-55).

- **Competition build:** extractive evidence (cited sentences), fully offline.
- **Later (F-14):** an LLM explanation that passes through the citation guard (AI_ARCHITECTURE.md §6).
- **Why it is not redundant with Uedu:** it answers across *courses* and *sources* found by search, not inside one course's knowledge base. It never runs on restricted content.

## 8. Pages that must be interactive

| Must be fully interactive (P0) | Interactive if time allows (P1) | Static or explanatory only |
| --- | --- | --- |
| Home, Search (with source excerpts), Resource, Explore, Course, Concept, Contribute, Review, About this demo; all in zh-TW and English | My Space (collections), Insights (coverage), Settings, command palette, phone layouts | Lecturer publishing, request access, notifications |

## 9. Explicit cut list (not built for the competition)

- Real authentication.
- Server or backend database.
- PPTX and DOCX upload parsing (MD, TXT and PDF only).
- OCR.
- Image search.
- Global atlas map, unless P2 time allows.
- Analytics.
- Email notifications.
- Mobile app.
- LLM explanations (deferred, F-14).
- A graph library for the concept page (React Flow only if P2-06 is built).

## 10. Definition of done for P0

1. All four brief queries (EVALUATION_PLAN.md, Q01–Q04) return relevant passages in the top 5, with correct page or slide references.
2. The contribution flow works end to end in one browser session, and the approved note is found by search.
3. No restricted item shows an excerpt or reaches the AI layer. The automated test passes.
4. Every resource and result shows provenance and license.
5. The site runs with `npm run dev` on Windows, and as a static build. It still works when the model is unavailable, in lexical-plus-concepts mode with a visible notice.
6. Every P0 screen is complete in zh-TW and English (the key-parity test passes) and matches its Phase 4 reference render at 1280 × 720 (CLAUDE_CODE_HANDOFF.md §12).
