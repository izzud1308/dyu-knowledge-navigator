# AI enhancement report (D-78)

12 Dec 2026, implementation phase §11 ("AI enhancement beyond semantic search"). Rules for this work: no LLM, no
generative answers, no paid API, no new large model; the search pipeline (BM25, rank fusion, embeddings, τ, evidence
gate, passage ranking, extractive excerpts) stays exactly as it was; every new capability gets its own evaluation, and
nothing planned or rule-based is called AI. Numbers come from `eval/results-ai.md` (written by `harness/ai-eval.mjs`)
and the contribution end-to-end test (`eval/e2e-contribute-hybrid.json`).

**Summary**

- **Built:** concept suggestions *by meaning* for contributions. When the user has turned on semantic search, the
  contribution wizard also suggests concepts whose definitions are close in meaning to the uploaded text, even when the
  text uses none of the glossary's words. Each suggestion says it came from the model and where (page and similarity);
  the contributor accepts or rejects it, and the reviewer sees which suggestions came from the glossary and which from
  the model.
- **Measured:** on 16 everyday-wording test texts the expected concept was suggested for 9 (the glossary: 0, by
  construction); none of 4 off-topic test texts got a suggestion; on 18 curated test resources the model's suggestions
  are more precise than the glossary's but find fewer of the curated tags, and adding them to the glossary's adds 3
  suggestions, none of them correct. Value is limited to texts that describe a concept in their own words.
- **Not built, with evidence:** course suggestion from the nearest existing resources (2 of 16 right at top 1, against
  11 of 16 for the shipped rule); related resources by meaning in the viewer (deferred); AI-inferred concept relations
  (deferred).

---

## 1. AI that already existed

| Capability | What it is | AI? |
| --- | --- | --- |
| Multilingual semantic search | multilingual-e5-small (q8, pinned revision, sha256-checked) in a web worker, after explicit consent; passage vectors precomputed at build time; fused with BM25 by reciprocal-rank fusion; evidence gate with τ = 0.86 | Yes (embeddings) |
| Duplicate check for contributions | Each uploaded page compared with existing passages by embedding similarity (flag at ≥ 0.97) when the model is ready; a labelled TF-IDF placeholder otherwise | Yes (embeddings) |
| Keyword search, concept expansion, "understood as", "why it matched" | BM25, the bilingual concept glossary, computed signals | No (rules and scores) |
| Glossary concept suggestions, course suggestions, type and language | Alias matches counted; courses that share those concepts (course_concepts.json); character ratio | No (rules) |
| Source excerpts | Sentences quoted verbatim from the matched passage | No (extractive) |

D-77 corrected the interface labels: glossary suggestions and computed course relations are no longer called AI.

## 2. New: concept suggestions by meaning (built)

**Where.** Contribution wizard, step 3 「建議標籤 / Suggested tags」, and the reviewer's metadata table.

**How it works.**

1. At build time, `scripts/embed-concepts.mjs` embeds each of the 39 concepts once, as a query made of its curated
   labels, aliases and definitions (`query: {label_zh}（{label_en}）。{aliases}。{definition_zh} {definition_en}`), with
   the same pinned model and integrity checks as the passage vectors, one text per call. Output:
   `public/data/concept-vectors.json` (80 KB).
2. In the browser, once the model is ready, the uploaded pages are split into paragraph-sized segments
   (`documentSegments` in `src/ai/semantic.mjs`: paragraphs, long ones split at sentence ends, ≤ 200 characters, at
   most 40 segments). This matches the unit the floor was calibrated on: the shipped passages have a median of
   56 characters and are about one paragraph each.
3. Each segment is embedded in the existing worker as a passage (`passage: {title} {page title}\n{text}`, one text per
   call), exactly like the duplicate check.
4. Each concept's score is its best cosine with any segment. Suggestions are the concepts at or above the floor
   **0.87**, within **0.05** of the best score, at most **3** (`src/ai/config.ts`).
5. Each suggestion is shown as a pencil chip with 「依語意：第 p 頁相似度 s」 / "By meaning: page p, similarity s", next
   to glossary suggestions (「依別名比對・出現 n 次」). The submission stores both lists, and Review shows 「詞表：…」 and
   「依語意：…」 on separate lines.

**Safeguards.** Nothing is decided by the model: suggestions stay pencil until the contributor accepts them, and the
reviewer still approves. The feature needs the model the user already turned on for search; it never starts a
download (when the model is off, one line offers semantic search, with the same consent as elsewhere). If the concept
vectors or the model are unavailable, only glossary suggestions appear. The comparison involves only the user's own
file and the public concept definitions, so no restricted resource can influence it.

## 3. Evaluation

**Data and rules** (`eval/ai/`, `harness/ai-eval.mjs`). Thresholds were chosen on a dev split only, by rules written
before any score was computed: zero suggestions on the dev off-topic fixtures, then the best F1 on the dev resources
(ties → higher floor, smaller margin). Dev: the 17 odd-numbered resources with curated tags and off-topic fixtures
F01–F04. Test: the 18 even-numbered resources, the 16 everyday-wording fixtures W01–W16 and the off-topic fixtures
F05–F08. The fixtures were written by the author on 12 Dec before any score was seen and are labelled test inputs, not
resources; each everyday fixture describes one concept without any of its labels or aliases. `npm test` re-runs the
evaluation from committed vectors and fails if the results change or if `src/ai/config.ts` drifts from the calibrated
values.

**Results (test).**

| Test | Glossary (shipped before) | By meaning (new) |
| --- | --- | --- |
| 18 resources, suggestions shown: precision / recall of curated tags | 0.661 / 1.0 (59 shown) | 0.765 / 0.667 (34 shown) |
| 18 resources, glossary + meaning together | — | 0.629 / 1.0 (62 shown: 3 added, none correct) |
| 18 resources, ranking without a floor: a curated tag first | 17 / 18 | 15 / 18 |
| 16 everyday-wording texts: expected concept shown | 0 / 16 (by construction) | **9 / 16**; in the top 3 without a floor: 16 / 16 |
| 4 off-topic texts: any suggestion | 0 / 4 | **0 / 4** (highest score 0.852, floor 0.87) |
| 8 two-topic pages (pairs of everyday texts): expected concepts shown | — | 9 / 16 with segments (1 wrong); 9 / 16 with one vector per page (4 wrong) |
| Same 24 fixtures embedded by the app's worker in Chrome | — | Same suggestions as Node for 24 / 24; top score within 0.003 |

**In the app.** The contribution end-to-end test uploads the sample PDF (R38, a three-page note on histogram
equalization) with the model on: three suggestions by meaning appear in about 1.5 s: 色彩模型 (0.89) and 直方圖等化 (0.88),
both in the curated tags, and 生成式 AI (0.88), which is wrong; it comes from the opening paragraph about a project for
the course 人工智慧與Python. A QA upload of a two-paragraph note in everyday words (no glossary terms) got 影像增強 and
直方圖等化, where the glossary suggested nothing.

**False positives.** Everyday texts: 5 wrong suggestions over 16 texts (W01 次臨界導通, W05 物理氣相沉積 instead of
chemical, W07 摻雜, W08 會計資訊系統, W10 調整分錄). Test resources: 8 suggestions not in the curated tags (R02 MOS 電容,
R14 MOS 電容 and 臨界電壓, R18 頻域濾波, R22 基體效應 and MOSFET, R24 調整分錄, R34 直方圖等化). Almost all are neighbours of
a right concept in the same subject; the two cross-subject errors are 生成式 AI on the sample PDF and 會計資訊系統 on W08.
The off-topic texts scored at most 0.852 against the 0.87 floor, a small margin.

**Runtime and memory.** No new model and no new network host: the 135 MB model is the one the user already enabled.
Headless Chrome (one thread, two-core VM): 60 ms median per short text; 1.5 s from step 3 to suggestions for the
sample PDF. Node: 10 ms per text; ranking the concepts and neighbours takes about 1 ms per document. Extra data: 80 KB (`concept-vectors.json`, fetched only at
step 3 with the model ready); in memory 60 KB of concept vectors plus at most 40 segment vectors (61 KB).

## 4. Rejected and deferred

| Candidate | Decision | Evidence |
| --- | --- | --- |
| Course suggestion from the nearest existing resources (each of the 3 closest resources votes for its course) | **Rejected** | Test split, leave-one-out: right course first for 2 of 16 documents, against 11 of 16 for the shipped rule (courses sharing glossary concepts); in the top 3 for 7 of 16 against 16 of 16. Off-topic texts got no neighbour above the floor (0 of 4), and no hidden resource was ever returned (0 leaks over 7 personas). |
| Related resources by meaning in the viewer | **Deferred** | Of the top 3 by meaning, 0.677 share a curated concept (random: 0.134), but most are already in the curated "shared concepts" list; 32 of 99 slots are new, 7 of them from another college, and nothing tells which new ones are useful without a teacher's judgement. |
| AI-inferred concept relations and prerequisite suggestions | **Deferred** | Needs an evaluation set of verified relations and a curator workflow; no such edges are shipped, so the graph keeps its curated-only legend. |
| Automatic metadata beyond type and language | **Not started** | Type and language stay rules; no evaluation data. |
| A larger or second model, or an LLM | **Excluded** | D-55 and §11: no new downloads, no generative text. |

## 5. Architecture

```
build time (Node)                                   browser (only after consent; model already loaded for search)
content/atlas/concepts.json ─ embed-concepts.mjs ─► public/data/concept-vectors.json ─┐
content/resources/*.md ───── embed.mjs ──────────► public/data/vectors.bin            │ (search, unchanged)
                                                                                     ▼
upload ─► extract (pdf.js / Markdown) ─► documentSegments ─► worker embedRaw (one per call) ─► suggestConcepts
        ─► pencil chips (依語意) ─► contributor accepts/rejects ─► submission.ai.meaning ─► Review shows the source
```

The code lives in `src/ai/` (`semantic.mjs`, shared with the evaluation harness so the evaluated code is the shipped
code; `config.ts`; `conceptVectors.ts`). It imports nothing from the search pipeline except the worker's `embedRaw`.
`src/search/` is unchanged.

## 6. Limitations

- Small data: 35 resources with curated tags, 16 everyday and 8 off-topic fixtures. One document moves a rate by several
  points; these are smoke tests, not benchmarks.
- The curated tags and the fixtures were written by the author who built the system. Real student uploads may be longer,
  messier and in other styles.
- It can only suggest the 39 concepts in the atlas; a document about anything else gets nothing, or a near neighbour.
- The floor hides some right concepts (7 of 16 everyday texts got no suggestion) and the off-topic margin is small
  (0.852 against 0.87).
- Long documents are capped at 40 segments and at most 3 suggestions by meaning.
- Browser vectors differ slightly from Node vectors (cosine ≥ 0.998 on the fixtures); a score close to the floor can
  land on either side.

## 7. Future work

- Recalibrate on real, consented uploads in a pilot, per subject if needed, and keep a held-out part for testing.
- Concept relation candidates for curators, evaluated against the curated edges before any are shown.
- Related resources by meaning as a separate, labelled section once teachers have judged a sample.
- Reviewer-side overlap explanations that point to the matching segments.

## 8. Reproduce

```
npm run data:embed      # passage and concept vectors (needs the pinned model in models/)
npm run eval:ai         # eval/results-ai.md from committed vectors; no model needed
node harness/ai-eval.mjs --embed   # re-embed the fixtures in Node (needs the model)
node scripts/browser-test.mjs      # browser vectors for the parity check (needs Chrome)
npm test                # includes the reproducibility and calibration checks
```
