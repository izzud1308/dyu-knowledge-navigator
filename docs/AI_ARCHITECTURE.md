# AI Architecture: Retrieval, Document Intelligence and Knowledge Atlas

Status: Phase 3, updated in Phase 4 · Date: 2026-12-11
Decision summary: **Option B+**. Real hybrid retrieval (BM25 + multilingual embeddings + fusion) runs in the browser over a precomputed index, with extractive source excerpts on every search. The LLM explanation layer behind a citation guard is **not part of the competition build** (D-55) and stays designed for later. The website needs no external AI service.

---

## 1. Principles

1. **Retrieval first, generation optional.** The core value is *finding* DYU material. Generated text is never required to understand a result.
2. **Deterministic where possible.** Language detection, concept linking, intent cues, "why this matched" and evidence extraction are code, not LLM calls.
3. **Permissions before retrieval.** Restricted content never enters the candidate set, snippets or prompts (GOVERNANCE.md §5).
4. **Every claim cites a passage.** Page and slide numbers come from passage metadata, never from model output.
5. **Label AI output.** AI-suggested metadata and AI-inferred relationships are stored and shown as such until a human confirms them.
6. **Honest naming.** Keyword matching is never called "semantic". Simulated features are labeled.

---

## 2. System overview

```mermaid
flowchart TB
  subgraph Build["Build time (Node scripts, run by the author)"]
    C[content/*.md with front-matter] --> I[ingest.ts: parse, split pages/slides, detect math, language]
    I --> K[link concepts with Atlas aliases]
    K --> CH[chunks.json]
    CH --> E[embed.ts: multilingual-e5-small, 'passage:' prefix]
    E --> V[vectors.bin int8 + manifest]
    A[atlas/*.json concepts, edges, courses] --> R[relate.ts: propose AI-inferred concept links]
    R --> A2[concept_edges.json with provenance]
    CH --> VAL[validate.ts: schema, license, provenance, access]
  end
  subgraph Run["Runtime (browser)"]
    Q[Query] --> QU[Query understanding: language, concepts, intent]
    QU --> LEX[BM25 over permitted chunks]
    QU --> W[Web Worker: e5 query embedding]
    W --> DEN[Dense cosine over permitted vectors]
    LEX --> F[Reciprocal-rank fusion + transparent boosts]
    DEN --> F
    F --> RES[Passage results + why-matched]
    RES --> ASK[Source excerpts: extractive, shown on every search]
    ASK -. later, F-14 .-> LLM[LLM via local proxy + citation guard]
    UP[Contribution upload] --> EXT[pdf.js / text extraction] --> SUG[Suggestions + duplicate check] --> REV[Review] --> IDX[Incremental index]
  end
  VAL --> Run
```

---

## 3. Document ingestion

| Format | Prototype (now) | Future (production) |
| --- | --- | --- |
| **Authored demo content** | Markdown with YAML front-matter and one `<!-- slide: n \| title: … -->` or `<!-- page: n -->` marker per unit (DATA_SCHEMA.md). Each unit carries its number, title, body, LaTeX and figure captions. **Tested:** 33 files parsed, chunked and indexed by the harness. | — |
| **PDF** (born-digital) | Build time: `pdfjs-dist` extracts text per page. Contributions: `pdfjs-dist` runs in the browser. **Tested:** 3 of 3 pages of R38.pdf extracted. **Required:** normalize the extracted text with `text.normalize('NFC')`, then NFKC on the CJK radical blocks (U+2E80–U+2FDF) and compatibility ideographs (U+F900–U+FAFF). Without it, 11 common characters in a Chrome-made PDF came out as look-alike radicals (⽤ U+2F64 for 用, ⽚ for 片) and 〈 as U+2329, so exact search and verbatim excerpts fail. Do not apply NFKC to the whole text: it would turn full-width punctuation half-width. | Layout-aware extraction (e.g. PyMuPDF) with headings, tables and reading order |
| **PowerPoint (PPTX)** | **Not in the MVP.** Demo slides are authored in Markdown, and the slide count is preserved. **Feasibility tested:** JSZip plus slide XML gives slide-numbered text, titles and speaker notes in the browser (slide order from `ppt/presentation.xml`; text from `<a:t>`; notes via the slide's `.rels`). | Same approach, plus text in tables, grouped shapes, SmartArt and charts; equations (OMML); OCR for text inside images. One unit per slide, so references stay "投影片 n". Binary `.ppt`: convert to PPTX or PDF first. |
| **Word (DOCX)** | **Not in the MVP.** **Feasibility tested:** JSZip plus `word/document.xml` gives heading-based sections. DOCX has no fixed pages, so references are 「第 n 節」 / section titles, not page numbers. | mammoth or python-docx with heading structure; or convert to PDF to keep page references |
| **Plain text / Markdown** | Read directly. Pages come from page-break markers or every ~1,200 characters. | Same |
| **Scanned documents** | Not supported. The upload says "This PDF has no text layer; OCR is future work". | OCR for Traditional Chinese and English, with confidence scores and human review of low-confidence pages |
| **Images and diagrams** | Indexed through **captions and alt text** written by the author or contributor | OCR plus image embeddings; captions from a vision-language model, reviewed by humans |
| **Formulas** | Written in LaTeX inside content, rendered with **KaTeX**, and indexed as normalized tokens (`V_{T}` → `v_t`, `\phi_F` → `phi_f`). **Tested limit:** math typeset inside a PDF does not survive pdf.js extraction (R35.pdf: formulas come out of order and in pieces). In PDF uploads the wizard counts no formulas, shows `extract.mathWarning` when math-like fragments appear, and excerpts skip lines that are mostly symbols | Math-aware OCR for scanned or PDF equations; formula-similarity search |

Every content file must declare `provenance` and `license`. Ingestion fails if either is missing (DATA_SCHEMA.md §6).

---

## 4. Document understanding

| Task | Method in the prototype | AI? | Human confirmation |
| --- | --- | --- | --- |
| Text extraction | Markdown parser, or pdf.js for PDFs | No | — |
| Page and slide preservation | The page or slide is the base unit. Each chunk stores `page` or `slide`, a `section` (slide title) and character offsets. | No | — |
| Chunking | One chunk per slide. Notes and pages are split by headings, then by length: ≤ 450 Chinese characters or ≤ 300 English words, with one sentence of overlap. A chunk never crosses a page boundary. | No | — |
| Metadata extraction | Taken from front-matter (authoritative) or from the contribution form | No | Contributor confirms all fields |
| Topic and concept classification | (1) Longest-match **alias linking** against the Atlas dictionary (zh, en, abbreviations, symbols). (2) **Embedding similarity** between the chunk and concept descriptions; candidates are kept above a threshold. | (2) is AI | Authored corpus: tags are curated. Contributions: suggestions are confirmed by the student, then checked by the reviewer. |
| Course suggestion (contributions) | Vote over the courses linked to the suggested concepts, plus similarity to each course's existing resources | AI (embeddings) | Student confirms; reviewer checks |
| Language detection | Ratio of CJK characters per chunk: zh-Hant, en or mixed | No | Editable |
| Math and figure detection | Regex for LaTeX delimiters; `has_figures` if captions are present | No | — |
| Duplicate detection | (a) Exact: SHA-256 of normalized text. (b) Near-duplicate: chunk cosine ≥ 0.92 between a new chunk and existing chunks (threshold tuned on test data) | (b) uses embeddings | Reviewer decides. A flag never blocks automatically. |
| Resource relationships | "Related resources" = cosine between resource centroids plus the number of shared concepts | AI (embeddings) | — |
| Concept relationships | Curated edges, plus **AI-inferred** `related_to` proposals from `relate.ts`: concept-description embeddings, keeping pairs with cosine above a threshold that are not already curated | AI | AI-inferred edges stay dashed and labeled until a reviewer promotes them |

**What the competition build actually does (D-73, D-77, D-78).** The table above is the design. In the build:
concept classification uses (1) alias linking for every resource and contribution, and (2) embedding similarity only
for contributions, only when the user has turned on semantic search: pages are split into paragraph-sized segments and
compared with precomputed concept vectors (floor 0.87, margin 0.05, at most 3, calibrated on a dev split; evaluated in
`eval/results-ai.md`, report in `AI_ENHANCEMENT_REPORT.md`). Shipped resources keep their curated tags. Course suggestion
uses the shared-concept vote only: the vote by similar resources was measured and rejected (right course first for 2 of
16 test documents, against 11 of 16). Related resources use shared concepts only; resource similarity was measured and
deferred. No AI-inferred concept relations exist in the data. Duplicate detection runs as designed, with a flag at
cosine ≥ 0.97.

**Never AI-decided:**
- Authorship.
- Copyright ownership.
- License choice.
- Access level.
- Whether material is an exam.

AI may only raise *flags* for these: for example, "contains words like 期中考 / answer key", or "high overlap with an existing resource". A human resolves every flag.

---

## 5. Search and retrieval

### 5.1 Components

| Component | Choice | Notes |
| --- | --- | --- |
| Normalization | Unicode NFKC; lowercase for Latin script; full-width → half-width | A converter from Simplified to Traditional Chinese is future work |
| Chinese tokens | `Intl.Segmenter('zh-Hant', {granularity:'word'})`, keeping word-like segments, **plus** character bigrams | The segmenter is built into modern browsers (widely available since April 2024). Bigrams add robustness. |
| English tokens | Split on non-alphanumeric characters (math tokens keep `_`); small stop-word list; optional light plural stripping | |
| Lexical scoring | **BM25** (k1 = 1.2, b = 0.75) over one field built as: resource title ×2 + slide/section title ×2 + body + concept aliases | A small custom TypeScript module (~200 lines) keeps scoring explainable. Alternative: Orama, which also supports BM25, vector and hybrid modes. |
| Dense model | **`Xenova/multilingual-e5-small`** (ONNX, Transformers.js), `dtype: q8` (118 MB model + 17 MB tokenizer ≈ 135 MB first download), 384 dimensions, mean pooling, L2-normalized | The same model and dtype are used at build time (passages) and runtime (queries). E5 needs the prefixes `"query: "` and `"passage: "`. |
| Vector search | Brute-force dot product over int8 vectors with per-vector scale (≈ 90–100 KiB for ≈ 230–250 chunks; 220 measured in the Phase 4 harness) | No vector database is needed at this scale |
| Fusion | **Reciprocal-rank fusion**: score = Σ 1 / (60 + rank) over lexical top 50 and dense top 50 | No score calibration needed between the two lists |
| Re-scoring | Transparent multiplicative boosts: linked-concept match ×1.15; requested resource type ×1.10; "derivation" intent with `has_math` ×1.10; "introductory" intent with a year-1 course or `level: intro` concept ×1.10. Starting values, tuned on the test set. | Every applied boost appears in "why this matched" |
| Diversity | At most 2 passages per resource in the top 10; a resource-grouped view is available | |
| Reranking | **No cross-encoder** in the prototype (model size). Future: a multilingual cross-encoder on the server. | |
| Fallback | If the model cannot load, run lexical search plus concept expansion only, with the banner *"Semantic search unavailable: keyword + concept mode"* | Graceful degradation |

### 5.2 Query pipeline

1. **Normalize** the query and **detect language** by CJK ratio.
2. **Link concepts.** Longest-match over the alias dictionary, e.g. "threshold voltage" → `K-VT` (臨界電壓 / 閾值電壓 / V_T / Vth).
3. **Detect intent** with rule-based cues:
   - Type: *slides / 講義 / 投影片*, *notes / 筆記*, *exercises / 習題 / 練習*, *lab / 實驗*.
   - Derivation: *derivation / derive / 推導 / proof* → `has_math`.
   - Language: *Chinese / 中文*, *English / 英文*.
   - Semester: a pattern like `113-2`.
   - Level: *introductory / intro / 入門 / 基礎* → boost year-1 courses and concepts marked `level: intro`.

   Each cue becomes a **chip**. Language and semester chips act as filters, which the user can remove. Type, derivation and level chips act as boosts.
4. **Expand the query.** Aliases of linked concepts are added in both languages, at weight 0.6 in BM25.
5. **Apply the permission filter.** Candidates are only chunks whose access scope the current persona holds: `public` for a guest; plus `dyu_internal` for any signed-in persona; plus `course_restricted` for students enrolled in that course. Items outside the persona's scopes are never scored. They can appear only as metadata stubs without text (GOVERNANCE.md §5).
6. **Retrieve.** BM25 top 50, and dense top 50 once the model is ready. Hard filters are applied before ranking.
7. **Fuse** with RRF, then apply boosts and diversity.
8. **Gate on evidence.** If the best fused result has no linked-concept or term match and its dense similarity is below τ, show the insufficient-evidence state. τ is calibrated on the negative queries in EVALUATION_PLAN.md.
9. **Render** passages with a highlighted excerpt, page or slide, signals and badges.

### 5.2a Reference implementation and refinements (Phase 4 revision)

`harness/search.mjs` in the Phase 4 pack implements §5.2 and Mode A of §6 on the real demo text. Port it to `src/search/`. The test runs showed these refinements were needed; they are part of the design now.

**Tokenizer:**
- Bigrams made only of function characters (怎麼, 要怎, 什麼, 時候) and bigrams with particles (的, 了, 嗎, 呢) are dropped.
- "between" joins the English stopwords.

**Concept dictionary:**
- Latin aliases match whole words, accept a plural ending, and treat hyphens as spaces ("low-contrast" matches "low contrast").
- Aliases that collide across subjects were removed:
  - 曝光 and "exposure" from 微影 (they matched photo exposure);
  - 亮度調整 (its bigram 調整 matched 調整分錄);
  - "mean" from 敘述統計.

**Ranking:**
- **Records:** link-only and metadata-only records are scored with at least the average document length, so BM25's length normalization does not lift a two-line record above full passages.
- **Derivation intent:** adds 推導 and "derivation" as expansion terms (0.6). Chinese slides then answer an English "derivation" query.
- **Evidence gate:** coverage is measured over query words (segmenter words, Latin words, math tokens), not bigrams.
- **Excerpts:** scored over query words (1.0) and the linked concepts' aliases (0.6). A sentence needs ≥ 2 distinct matches and ≥ 35% of the query's word weight.

**Listing and display (final run):**
- **Listing rule:** a resource is listed only if one of its passages can show why it matched: a linked query concept, a curated `part_of` child of one, a query word at word level, or (hybrid) similarity ≥ τ. Passages that rank only through bigrams of expanded aliases are not listed. Example: before the rule, "What is the difference between PVD and CVD?" also listed 半導體物理 and 半導體元件物理 slides, because the alias 物理氣相沉積 shares the bigram 物理 with their titles.
- **Why it matched** shows concepts, then query words that a matched concept does not already cover. Index bigrams are never shown.
- **Snippets** start at the sentence with the strongest evidence, add earlier sentences when it is near the end of the unit, and never cut a `$…$` formula.
- **Programme-wide resources** (the glossary R21, `course_id: null`) take their unit and college from `unit_scope`.
- **Records** index only `description` (subject matter). Rights and admin notes live in `record_note`, which is not indexed (DATA_SCHEMA.md).

**Browser test (11 Dec, Chrome):** the q8 model quantizes activations over the whole batch, so vectors depend on their batch-mates; the app and `npm run data:embed` embed one text per call. τ = 0.86 holds on browser-made query vectors (DEMO_STRATEGY.md §7.7).

**Hybrid test (11 Dec, Node):** e5 scores cluster between 0.7 and 1.0, as the model card warns, and Chinese questions score 0.03–0.05 higher than English ones. τ = 0.86 separates the development positives from the negatives with margins under 0.02. Hybrid passes 117 / 124 checks (keyword + concept: 110); embeddings alone find Chinese sources for English sentences but not for short English terms, which the concept dictionary handles. Details: DEMO_STRATEGY.md §7.4; results: `eval/results-hybrid.md`.
- **Coverage counts** (Insights) include only resources the viewer may read; course-restricted R14 is not counted for the coordinator.

These rules changed no check (84 / 90 before and after) and shortened noisy lists (Q25: 8 → 3 resources). Results: `eval/results-final.md`.

### 5.3 How the four brief queries and the main demo query are handled

| Query | Understanding | What finds the evidence | Expected top results (DEMO_DATA_SPEC.md) |
| --- | --- | --- | --- |
| "Find notes and lecture slides explaining **MOSFET threshold voltage** with mathematical derivations." | EN; concepts `K-MOSFET`, `K-VT`; types slides + notes; derivation → has_math | BM25 (expanded with 臨界電壓, 閾值電壓, V_T) plus dense; has_math and type boosts | R01 slides 8–10 (zh), R03 p.3 (zh note), R22 (en note), R05 (MIT OCW excerpt), R13 lab handout, R04 practice set |
| "Find materials related to **semiconductor doping**." | EN; `K-DOPING` (+ n-type, p-type, donor, acceptor) | Expansion to 摻雜/施體/受體 plus dense | R06 (zh slides, 113-2), R07 (zh note, 114-1), R08 (en Wikipedia excerpt), R02, R21 |
| "Find **introductory** materials about **financial accounting**." | EN; `K-FS`, `K-ACCEQ`; "introductory" → year-1 courses boost | Dense plus expansion to 財務報表, 會計恆等式 | R23 (初級會計(一) slides), R26 (en study guide), R24 (note), R27 (OpenStax link, metadata only) |
| 「照片太暗、**對比度**很低，怎麼讓細節變清楚？」 (main demo, Q24) | zh; `K-ENHANCE` from 對比度; no type or derivation intent | BM25 on everyday words (照片, 太暗, 細節) plus expansion to 影像增強 / 對比增強; dense adds paraphrases | R37 (slides 3, 2, 8), R31 (p.4), R30 (slide 6). Tested in keyword + concept mode (DEMO_STRATEGY.md §4) |
| "Find **Chinese-language** resources about **thin-film deposition** using an English query" | EN; `K-TFDEP` (+CVD, PVD, ALD); **language chip zh** | Multilingual embeddings match EN → zh, plus expansion to 薄膜沉積, 化學氣相沉積, 濺鍍 | R09 (zh slides), R10 (zh note), R11 (zh Wikipedia excerpt), R20, R12 |

### 5.4 "Why this matched": deterministic, not generated

Example signals:
- *Concept: 臨界電壓 (threshold voltage), linked from "threshold voltage"*
- *Terms: MOSFET, 推導*
- *Meaning match: high (top 3% of passages)*
- *Contains derivation (math)*
- *Filter: Chinese*
- *Course: 半導體元件物理 (verified course name) · Synthetic demo content*

### 5.5 Related resource recommendation
For each resource, Navigator ranks other resources by a weighted sum of 0.7 × cosine between resource centroids and 0.3 × Jaccard overlap of concepts. A resource's centroid is the mean of its chunk vectors.

---

## 6. Source excerpts and the deferred LLM mode ("Ask these sources")

**Phase 4 update (D-43, D-55):**
- **Competition build:** Mode A runs automatically on every search and fills the 來源摘錄 / Source excerpts panel beside the results (P0-16). The panel is shown only when the evidence is strong enough (CLAUDE_CODE_HANDOFF.md §6); otherwise the insufficient-evidence state appears.
- **Mode B** (LLM) is **not built** for the competition. Its design, the prompt contract and the citation guard below stay documented for later (F-14).

**Scope.** Only the top permitted passages from the current search, or one selected resource. Six passages at most. There is no open chat.

| Mode | How it works | Runs offline | Label in the UI |
| --- | --- | --- | --- |
| **A. Extractive (competition build)** | Split passages into sentences (zh by 。！？; en by . ! ?). Score each sentence by overlap with the query and expanded concept terms; optionally re-score the top 15 by embedding similarity. Show the best 2–4 sentences, preferring two different sources, each with its citation. | Yes | "Extracted from sources: no generated text" |
| **B. LLM explanation (later, F-14)** | Only passages from resources marked `external_ai_ok: true` are sent (GOVERNANCE.md §6); others stay in Mode A. Passages are sent as `[P1]…[P6]` with title, course and page. The model must answer only from them and return JSON. The answer passes the **citation guard** before display. On any error, timeout (8 s) or a guard failure across the whole answer, Navigator falls back to Mode A. | Only with a local model | "AI explanation based only on these sources" |

**Prompt contract (Mode B):**
- **System:** "Answer only from the numbered DYU passages. End every sentence with citations like [P2]. If the passages do not contain the answer, return {"insufficient": true}. Do not add facts, numbers, formulas or page numbers that are not in the passages. Answer in {zh-TW|en}."
- **Output:** `{"insufficient": boolean, "sentences": [{"text": string, "cites": ["P1"]}]}`

**Citation guard (code, not model):**
1. Every `cites` id must be one of the passages provided. Unknown ids → the sentence is dropped.
2. A sentence with no citation → shown greyed as "unsupported", or dropped (setting).
3. Text inside quotation marks (「」, “”, "") must appear verbatim in a cited passage. Otherwise the quote marks are removed and the sentence is flagged.
4. Numbers and LaTeX tokens in a sentence must appear in a cited passage. Otherwise the sentence is flagged "check source".
5. Page and slide labels are added by code from passage metadata.
6. `insufficient = true`, or nothing surviving the guard → *"The retrieved sources do not answer this. Try: [related concepts]"*.

**Compare sources (P2):** two passages side by side. Mode A shows shared and unique concepts and notation differences (from tags and LaTeX tokens). Mode B adds a guarded comparison.

**Related topics:** Atlas neighbors of the linked concepts, plus concepts that co-occur in the top results.

---

## 7. Knowledge Atlas architecture

### 7.1 Model
| Node | Source |
| --- | --- |
| College, Department/Program | DYU overview page (official public data) |
| Course | MOE ColleGo course maps and DYU curriculum files (verified names, year level, required status) |
| Course offering (semester) | Simulated for the demo (labeled) |
| Concept | Curated by the author, with zh and en labels and aliases |
| Resource, Passage | Demo corpus |

| Edge | Meaning | Provenance values (shown in the UI) |
| --- | --- | --- |
| `course_sequence` (Course → Course) | Course order in the official curriculum | `curriculum_sequence` = **verified** (year order or numbered series from an official source) · `prerequisite_stated` = from a syllabus prerequisite field (none collected yet) · `ai_inferred` |
| `covers` (Course → Concept) | The course teaches the concept | `syllabus_stated` (future) · `curated` · `ai_inferred` |
| `prerequisite_of`, `part_of`, `related_to` (Concept → Concept) | Conceptual structure | `curated` · `ai_inferred` (with score) |
| `tagged` (Passage → Concept) | The passage discusses the concept | `curated` · `ai_suggested` · `contributor_confirmed` |

**Verified curriculum relationships and AI-inferred conceptual relationships never share a visual style.**
- Solid edges are verified or curated.
- Dashed edges are AI-inferred.
- Every edge opens a popover with its source and evidence.

### 7.2 Storage decision: no graph database
- **Prototype:** normalized JSON arrays, loaded into in-memory adjacency maps.
- **Future:** relational tables in PostgreSQL, with recursive CTEs for paths.
- **Why not a graph database:** the graph will stay in the thousands of nodes; queries are 1–2 hops; and a graph database adds operations cost without a capability gain.

### 7.3 Algorithms
| Feature | Algorithm |
| --- | --- |
| Prerequisites of a concept | Reverse BFS over `prerequisite_of`, depth ≤ 2 |
| Where it is taught | Courses with a `covers` edge, sorted by year level |
| Learning pathway | Topological order of the prerequisite subgraph, mapped to courses and ordered by year. Shown as a numbered path, with its provenance mix stated. |
| Cross-disciplinary pathway | The same, allowed to cross departments (e.g. Python data processing → accounting information systems) |
| Coverage matrix (Insights) | Courses × concepts, with cell values = number of resources and the provenance of the mapping |

### 7.4 Visualization
A small **neighborhood graph** on each Concept page, drawn with a fixed-slot HTML and SVG layout (D-47; React Flow only for the P2 global map): the concept, its prerequisites, related concepts and where it is taught. There is a legend for solid and dashed edges. Under 768 px it becomes a list. A full atlas map is P2.

---

## 8. How much AI actually works: options compared

| Criterion | **A. Fully simulated** | **B. Functional retrieval, precomputed embeddings** | **C. B + real LLM** |
| --- | --- | --- | --- |
| Development complexity | Low | Medium | Medium–high (proxy, guard, fallbacks) |
| API costs | None | None | None to low (free quota or a local model); paid APIs cost per use |
| Reliability in a live demo | High for scripted queries, but fails on any unscripted query | High: no runtime dependency except the one-time model download, which is cached and can be pre-warmed | Depends on network, quota and latency; needs a fallback |
| Offline or local execution | Yes | Yes after the first load; the model can also be self-hosted in `public/models/` | Only with a local LLM (e.g. Ollama) |
| Deployment | Static | Static (GitHub Pages, Netlify or Vercel) | Static site plus a local proxy for the key. LLM mode is off on the public URL. |
| Competition demo quality | Looks good until a judge types a new query | Strong: any query works, with real citations | Strongest when it works; risky live |
| Privacy | n/a | High: queries never leave the browser | Depends on provider. Unpaid Gemini API use may be used by Google to improve its products; a local model keeps data on the laptop. |
| Extra API keys | None | None | Yes, unless local |
| Honest "AI" claim | None possible | "Real multilingual semantic retrieval" | Same, plus "optional grounded explanations" |

**Recommendation: B as the foundation, plus C behind a toggle.** **Decision for the competition (D-55): B only.** C stays designed for later (F-14).
- The demo video shows B working on unscripted queries.
- Mode B of "Ask these sources" appears only if the author has a key or a local model, and is labeled. (Competition build: not built, D-55.)
- Nothing is pre-written to look generated.

---

## 9. Model and provider choices

| Use | Choice | Size | Why | Alternatives considered |
| --- | --- | --- | --- | --- |
| Embeddings (build + runtime) | `Xenova/multilingual-e5-small`, q8 | ONNX file 118 MB + tokenizer 17 MB ≈ 135 MB (one-time download, browser-cached) | Runs in the browser with Transformers.js; multilingual (zh, en, vi); 384-dimensional vectors keep the index tiny | An API embedding service (needs key and network; not used for the core). Larger multilingual models for a future server. |
| Runtime library | `@huggingface/transformers` in a Web Worker | JS bundle; ONNX Runtime WASM is fetched from its CDN by default (can be self-hosted) | No backend; cached for offline use | Orama for search (optional) |
| LLM (later, F-14; not in the competition build) | Provider adapter with `none` (default), an **OpenAI-compatible endpoint** (works with a local Ollama server or a paid API) and **Gemini** | — | No credits assumed; works without any key | — |

**Provider caveats:**
- Under Google's terms, content sent on the *unpaid* Gemini quota is used to improve Google products. Only synthetic or openly licensed demo passages may ever be sent.
- The Gemini API terms require users to be 18 or older.
- Keys live in `.env.local`, read by a small local proxy. They are never in the client bundle or the ZIP.

---

## 10. Performance and size budget

| Item | Budget | Basis |
| --- | --- | --- |
| Corpus | 36 resources (32 with text), ≈ 230–250 chunks (220 measured on the 33 authored resources) | DEMO_DATA_SPEC.md |
| Vectors | ≈ 105–150 KiB (int8 × 384 dimensions) | Computed: chunks × 384 bytes |
| Lexical index build at startup | < 100 ms (target; to be measured) | ≈ 400 short documents |
| Query embedding (warm, WASM) | Target < 300 ms (to be measured) | Small model; one short query |
| First semantic use | One-time ≈ 135 MB download with progress bar | Model and tokenizer size (measured 11 Dec) |

---

## 11. Real versus simulated AI (for the "About this demo" page)

| Capability | Status |
| --- | --- |
| Multilingual semantic retrieval (embeddings) | **Real** |
| BM25 keyword retrieval, concept expansion, fusion | **Real** |
| Query understanding chips | **Real** (rule-based plus dictionary; the About page says so) |
| Why-matched explanations | **Real** (computed signals) |
| Contribution suggestions and duplicate check | **Real** (glossary aliases and shared course concepts; when the model is ready, also concept suggestions by meaning, labelled 「依語意」 (D-78); duplicate check by embedding similarity ≥ 0.97 when the model is ready, otherwise a labeled TF-IDF placeholder) |
| AI-inferred concept links | **Designed, not in the demo data** (every edge in `concept_edges.json` is curated; the UI shows the dashed style only when such edges exist) |
| Source excerpts (extractive) | **Real** |
| LLM explanations | **Not enabled** in the competition build (D-55); Settings and About say so |
| Lecturer publishing, TronClass connector, accounts | **Simulated** (labeled) |

---

## 12. Future university deployment: AI layer (kept separate)

```mermaid
flowchart LR
  SRC[Opt-in sources: lecturer uploads, LMS connector, student contributions, syllabus export] --> Q[Ingestion queue]
  Q --> P[Parsing: PDF/PPTX/DOCX, OCR zh-Hant/en, math OCR, captions]
  P --> HR[Human review of low-confidence metadata and rights]
  HR --> IDX[(PostgreSQL + pgvector + full-text with a Chinese analyzer)]
  U[User via DYU SSO] --> API[Search API with ACL filter before retrieval]
  API --> IDX
  API --> RR[Multilingual cross-encoder reranker]
  API --> GW[LLM gateway: campus-hosted or contract-protected model]
  GW --> CG[Citation guard + audit log]
```

- **Data residency:** content stays on DYU infrastructure. Any external model is used only under terms that prohibit training on the data.
- **Server-enforced access:** access is checked in the API before retrieval and before prompt assembly, never in the client.
- **Evaluation:** an evaluation harness runs the EVALUATION_PLAN.md test set on every index rebuild.
