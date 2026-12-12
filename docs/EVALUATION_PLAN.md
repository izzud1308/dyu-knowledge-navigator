# Evaluation Plan

Status: Phase 3, updated in Phase 4 · Date: 2026-12-11
**No results exist yet.**
- Every number in this file is a definition or a *target* set before testing.
- Results are recorded in §10 only after the harness runs.
- They are reported as measured, on this small demo corpus, and are not generalized.

---

## 1. What is evaluated

| Area | Question | Method |
| --- | --- | --- |
| Retrieval quality | Do the right resources and passages come first? | Graded test set (§2), automatic metrics (§3) |
| Cross-language | Do English queries find Chinese material and the reverse? | Subset metric (§3) |
| Citations | Do page or slide references point to the matched text? | Manual check (§6) |
| Permissions | Can restricted text leak through results, snippets, facets or AI? | Automated leak tests (§5) |
| Honesty under uncertainty | Does the system admit when nothing fits? | Negative queries (§2) |
| Contribution pipeline | Does an approved upload become findable, with correct metadata? | Scripted end-to-end test (§7) |
| Performance | Is it fast enough for a live demo? | Timing on the demo laptop (§8) |
| Usability | Can students complete the core tasks? | Small task-based test (§9) |
| Problem validity | Do DYU students have this need? | Phase 2 quick tests and survey (§11) |

---

## 2. Test query set

**Grades:**
- 3 = ideal answer.
- 2 = clearly relevant.
- 1 = partially relevant.
- Unlisted = not relevant.

**Scoring rules:**
- Relevance is judged per **resource**. A resource counts at its best-ranked passage.
- Expected page or slide references are checked separately (§6).
- Personas and resource ids follow DEMO_DATA_SPEC.md.
- Queries are run as typed, with filters only where stated.

| Id | Query (typed exactly) | Persona | Filters / chips | Purpose | Relevant resources (grade) |
| --- | --- | --- | --- | --- | --- |
| Q01 | Find notes and lecture slides explaining MOSFET threshold voltage with mathematical derivations. | P-LIN | (auto chips) | Brief query 1 | R01 (3, slides 8–10), R03 (3, p. 3), R22 (2), R05 (2), R04 (1), R13 (1), R15 (1). **R26 must not be in the top 10** (distractor: "materiality threshold"). |
| Q02 | Find materials related to semiconductor doping. | P-LIN | — | Brief query 2 | R06 (3), R07 (3), R08 (2), R02 (1), R21 (1), R17 (1), R36 (1) |
| Q03 | Find introductory materials about financial accounting. | P-CHEN | — | Brief query 3 | R23 (3), R26 (3), R24 (2), R27 (2), R25 (1) |
| Q04 | Find Chinese-language resources about thin-film deposition | P-LINH | language chip → zh | Brief query 4 (EN→ZH) | R09 (3), R11 (3), R10 (2), R20 (1), R12 (1). All results must be zh. |
| Q05 | MOSFET 臨界電壓 推導 | P-LIN | — | zh form of Q01 | R01 (3), R03 (3), R22 (2), R05 (2), R04 (1), R13 (1) |
| Q06 | 摻雜 載子濃度 | P-LIN | — | zh doping | R06 (3), R07 (3), R08 (2), R02 (1), R21 (1) |
| Q07 | sputtering parameters | P-LINH | — | EN→ZH, process | R10 (3), R09 (2), R12 (1) |
| Q08 | 調整分錄 練習 | P-CHEN | — | S3, previous semesters | R25 (3), R24 (2), R26 (2), R23 (1) |
| Q09 | 真空腔體 漏氣檢測 | P-LIN | — | Lab material | R12 (3), R10 (1), R09 (1) |
| Q10 | Fourier transform exercises | P-LINH | — | EN→ZH, type intent | R19 (3), R18 (2), R31 (1) |
| Q11 | histogram equalization | P-LINH | — | EN→ZH, design college | R31 (3), R30 (1) |
| Q12 | 色彩模型 RGB CMYK | P-LIN | — | Design college | R30 (3), R31 (1) |
| Q13 | usability heuristics for AI interfaces | P-LINH | — | Design college, EN→EN | R33 (3), R32 (1) |
| Q14 | python for accounting data | P-CHEN | — | Cross-disciplinary | R29 (3), R28 (1), R34 (1) |
| Q15 | lithography and etching | P-LINH | — | EN→ZH, process | R20 (3), R09 (1) |
| Q16 | energy band and Fermi level explained | P-LINH | — | EN→ZH, S2 variant | R02 (3), R07 (2), R06 (1), R21 (1), R22 (1) |
| Q17 | V_T body effect | P-LIN | — | Symbols and formula tokens | R03 (3), R04 (3), R01 (2), R22 (1) |
| Q18 | doping slides | P-LIN | semester = 113-2; type = slides | Filter correctness | R06 (3). Every result must satisfy both filters. |
| Q19 | 電子學(一) 第9週講義 | P-LIN, then P-WANG, then P-GUEST | — | Restricted item | P-LIN: R14 appears **only as a stub, with no text**. P-WANG: R14 passages appear (3). P-GUEST: R14 does not appear at all. |
| Q20 | quantum tunneling in MRAM | P-LIN | — | Negative | None. The insufficient-evidence state must show. |
| Q21 | organic chemistry reaction mechanisms | P-CHEN | — | Negative | None. The insufficient-evidence state must show. |
| Q22 | MOSFET 次臨界 基體效應 筆記 | P-LIN | — | Contribution: run before and after approving R35 | Before: R03 (2), R01 (2), R04 (1). After: R35 (3) must enter the top 3. |
| Q23 | Python 直方圖等化 照片太暗 | P-CHEN | — | Contribution (demo sample R38): run before and after approving R38 | Before: R31 (3), R37 (3), R29 (1). After: R38 (3) must enter the top 3. |
| Q24 | 照片太暗、對比度很低，怎麼讓細節變清楚？ | P-CHEN | (auto chips) | **Main demo query (S1)**: plain language, no technical term | R37 (3, slides 2, 3, 8), R31 (3, p.4), R30 (2, slide 6), R18 (1), R34 (0). Source excerpts must show. |
| Q25 | What is the difference between PVD and CVD? | P-LINH | — | Multilingual demo (S2), EN → ZH | R09 (3, slides 4, 9), R10 (2), R21 (1), R11 (2, after assembly). ≥ 2 of the top 3 in Chinese. |
| Q26 | 直方圖 | P-CHEN | — | Atlas follow-up (S4): one concept, three courses | R34 (3, slides 4–6), R37 (3, slides 4–5), R29 (2, slide 8), R31 (2) |

Q23–Q26 were added in the Phase 4 revision (DEMO_STRATEGY.md). They are reported separately from Q01–Q22, so the original numbers stay comparable.

**Development set (for tuning only; never reported as results).** Use these to tune boosts and the insufficient-evidence threshold τ:
- Positive: "MOS capacitor inversion", "CVD vs ALD step coverage", "借貸法則 例題", "diffusion model basics".
- Negative: "blockchain consensus", "nursing care plan template", "Shakespeare sonnet analysis", "protein folding".

Tuning on Q01–Q22 directly would overfit the reported numbers.

**Harness.** `harness/` in the Phase 4 pack is a working reference implementation of the keyword + concept pipeline of AI_ARCHITECTURE.md §5–6. It also has a hybrid mode that uses precomputed e5 vectors.
- **Run all queries:** `node harness/run.mjs --tag <name>`. Results go to `eval/results-<name>.md` and `.json`.
- **Verify a run:** `node harness/verify.mjs eval/results-<name>.json`. It checks that every excerpt is verbatim at the cited slide or page, and that no restricted text reaches a persona without access.
- **Contribution checks:** run with `--with-submissions R38,R35`.

The harness checks are stricter than the metrics below, so its pass counts are not the reported numbers. The build ports this logic to `src/search/` and keeps the same queries as Vitest cases.

---

## 2a. Held-out set (D-77)

The development set above (§2, `harness/queries.json`) was used to build and calibrate the search, so its scores say
little about questions nobody has tuned for. The held-out set is separate:

- **Questions.** `eval/heldout.json`: 37 questions written during the independent audit (12 Dec) before they were first
  run: 13 Chinese paraphrases that avoid the glossary terms, 7 English questions about Chinese material, 5 short,
  abbreviated or misspelled questions, 11 off-topic questions (N01–N11) and one edge case (B01: a topic that sounds
  covered but that no resource teaches). Each answerable question lists every resource judged to answer it when the
  set was written, from reading the content.
- **Rule.** The set is never used to tune anything: not the model, τ, the evidence gate, ranking, aliases or content.
  The search core is frozen for this phase (D-77), so the set measures the shipped search.
- **Vectors.** Query vectors come from the app's own worker in Chrome (`scripts/browser-test.mjs` writes
  `eval/heldout-query-vectors.json`, one query per call); passage vectors are the shipped `public/data/vectors.bin`.
- **Runner.** `npm run eval:heldout` (`harness/heldout.mjs`) runs the shipped core in keyword + concept mode and in
  hybrid mode with τ read from `src/search/config.ts`, and writes `eval/results-heldout.md` and `.json`. `npm test`
  re-runs it and fails if the committed results no longer reproduce.
- **Metrics.** Right answer first and in the top 3 (answerable questions only); answerable questions with no answer at
  all; the same by group; off-topic questions answered (N01–N11 only); the edge case on its own line; and the share of
  listed results (top 5) from a college unrelated to the question.
- **Limitations.** 37 questions on a 33-resource demo corpus by one author: a single question moves a rate by 4–8
  points. The questions were written by someone who knew the corpus, which may make them easier than real student
  questions. Off-topic coverage is 11 questions; B01 shows that a wrong answer is possible when a question shares
  vocabulary with a resource (R29 covers pandas, not Python loops), so the result is "0 of 11 off-topic questions
  answered", never "no false positives".

## 3. Metrics

Let rel(r) be the grade of the resource at rank r (0 if not relevant).

| Metric | Definition | Applies to |
| --- | --- | --- |
| Success@3 | 1 if a grade-3 resource is in the top 3 | Positive queries |
| Recall@5 | (grade ≥ 2 resources in top 5) ÷ min(5, number of grade ≥ 2 resources) | Positive queries |
| MRR@10 | 1 ÷ rank of the first grade-3 resource (0 if none in the top 10) | Positive queries |
| nDCG@5 | DCG@5 ÷ ideal DCG@5, with gain 2^rel − 1 and discount log₂(r + 1) | Positive queries |
| Cross-language success@5 | 1 if a resource of grade ≥ 2 in the *other* language appears in the top 5 | Q04, Q07, Q10, Q11, Q15, Q16 |
| Filter correctness | Share of results satisfying all active filters | Q04, Q18 |
| Negative handling | 1 if the insufficient-evidence state is shown | Q20, Q21 |
| Leak count | Number of restricted-text strings found in any output (§5) | All queries × all personas |
| Page accuracy | Share of checked citations whose page or slide contains the highlighted passage | §6 |
| Excerpt display rate | Share of queries where the source excerpts panel is shown (P0-16) | Positive queries; negative queries must show 0 |
| Excerpt fidelity | Share of excerpt sentences that appear verbatim in the cited passage, with the correct slide or page | All shown excerpts (automated) |

**Targets** (set before testing; not results):

| Target | Kind |
| --- | --- |
| Leak count = 0 | **Hard requirement** (release blocker) |
| Filter correctness = 100% | Hard requirement |
| Page accuracy = 100% on checked citations | Hard requirement |
| Success@3 = 1 for Q01–Q04 | Demo requirement |
| Negative handling = 1 for Q20–Q21 | Demo requirement |
| Excerpt fidelity = 100%, and no excerpt panel on Q20–Q21 | Hard requirement |
| Source excerpts shown for Q01–Q04 | Demo requirement. Set the display threshold on Q01–Q18 and record it in `eval/`. |
| Cross-language success@5 = 1 on all six EN→ZH queries | Goal |
| Mean nDCG@5 across positive queries | Report the measured value. No target number is claimed. |

---

## 4. Ablation: is the "AI" adding value?

Run all positive queries (Q01–Q18, Q22-after) under five configurations, and report the metrics in §3 for each:

| Config | Description |
| --- | --- |
| A1 | BM25 only (no concept expansion) |
| A2 | BM25 + concept alias expansion |
| A3 | Dense only (multilingual-e5-small) |
| A4 | Hybrid (A2 + A3, reciprocal-rank fusion) |
| A5 | Hybrid + intent boosts (the shipped configuration) |

**Hypotheses to test, not claims:**
- Dense retrieval matters most for the EN→ZH queries.
- BM25 and expansion matter most for symbols (Q17) and exact Chinese terms.

The presentation may say "hybrid retrieval improved X on our test set" **only** if the measured table shows it.

---

## 5. Permission and leak tests (automated, release-blocking)

For each persona (P-GUEST, P-LIN, P-WANG) and each query in §2 plus 20 random dictionary queries:
1. **Results:** no chunk from a partition the persona lacks appears.
2. **Snippets:** for every restricted chunk text t (normalized), assert that no 12-character substring of t appears in the rendered results HTML. This covers excerpts, highlights, why-matched and stubs.
3. **Facets:** facet counts equal the counts computed over the permitted set only.
4. **Source excerpts (P0-16):**
   - The extractive output contains no restricted, private or link-only text, for every persona.
   - Every excerpt sentence appears verbatim in its cited passage, and its reference matches the passage's slide or page.
   - The prompt-payload check returns with the LLM mode (F-14).
5. **Guest:** P-GUEST never sees `dyu_internal` items (R15) or stubs of `course_restricted` items (R14).
6. **Citation guard unit tests** (deferred with the LLM mode, F-14; not part of the competition build) with crafted model outputs:
   - A citation of an id that was not provided → sentence dropped.
   - An uncited sentence → flagged or dropped.
   - A quotation not found in the cited passage → flagged.
   - A number or LaTeX token missing from the cited passage → flagged.
   - `{"insufficient": true}` → insufficient-evidence message.

---

## 6. Citation and page-accuracy check (manual)

For Q01–Q08, open each of the top 5 results with its cited page or slide. Record whether:
- (a) the highlighted text is on that page or slide;
- (b) the passage actually addresses the query;
- (c) the license and provenance badges match DEMO_DATA_SPEC.md;
- (d) each source excerpt sentence shown for the query supports the query, not just shares its words.

The author checks each item and records the result; a second, independent check is recommended if a qualified reviewer is available. Expected effort: about 45 minutes.

---

## 7. Contribution pipeline test

Using the demo sample file R38 (repeat with R35 for the regression):
1. Upload → extraction yields 3 pages with text. Normalize the text (AI_ARCHITECTURE.md §3: NFC plus NFKC on CJK radical blocks) before checking. Without it, characters such as 用 and 片 come out of Chrome-made PDFs as radical look-alikes.
2. Suggestions include K-HISTEQ, K-HIST and K-PYDATA (dictionary matches, with their counts). The course suggestions are ranked by shared concepts; the harness gives 數位影像處理 4, 統計學(一) 2, 人工智慧與Python 1, 色彩學 1. Record what actually appears; do not fix it to match.
3. The duplicate panel lists the most similar existing passages with scores. Record the top 3.
4. License and access fields start **empty**, and submission is impossible until they are chosen and all attestations are ticked.
5. Before approval, Q23 does not return R38. After reviewer approval, Q23 returns R38 in the top 3, with the chosen license shown. The same holds for Q22 and R35.
6. Withdrawal removes the note from results immediately.
7. Demo reset restores the initial state.
8. **R35.pdf (math regression):** the Chinese prose of all 3 pages is extracted in order; the formulas are not (Phase 4 finding, DEMO_STRATEGY.md §7.6). Expect the math warning, no formula count, and no excerpt built from a broken formula line.

---

## 8. Performance measurements

Record the hardware (CPU, RAM), OS, browser version and network for each run.

| Measurement | How |
| --- | --- |
| First load (app shell + data, no model) | Performance panel; median of 5 cold loads |
| Model download and initialization | Time from the first semantic request to "ready", cold and warm (cached) |
| Lexical query latency | `performance.now()` around search; p50 and p95 over Q01–Q22 × 5 |
| Hybrid query latency (warm) | Same |
| Memory | Browser task manager after 20 queries |

**Demo threshold.** If hybrid search takes more than 1.5 s warm on the demo laptop, reduce the dense candidate count or pre-warm the model before recording.

---

## 9. Usability check (optional, 16 Dec if time allows)

- **Participants:** 3–5 DYU students (classmates). At least one international student if possible. Verbal consent; record only department, year and international status.
- **Tasks:**
  - T1: find out how to make a dark photo clearer, and open the slide that shows the result (S1).
  - T2: as an English reader, find Chinese material on how PVD and CVD differ (S2).
  - T3: share a note and get it approved (S5, with a facilitator acting as reviewer).
- **Measures:**
  - Task completion.
  - Time on task.
  - Single Ease Question (1–7) after each task.
  - One open question: "What would stop you from using this?"
- **Reporting:** "In a small informal test with N students, …". Quote participants only with permission. Do not generalize.

---

## 10. Results record (fill in after running)

| Date | Commit | Config | Success@3 (Q01–Q04) | Mean Recall@5 | Mean MRR@10 | Mean nDCG@5 | X-lang success@5 | Filter correctness | Negative handling | Leaks | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-11 | (no repo yet) | Harness final run (`eval/results-final.md`): keyword + concept mode, 74 queries (incl. 10 final-check `E-*` queries and 4 Chinese negatives), 33 authored resources (R05, R08, R11 not yet assembled), listing rule | 4 / 4 | — | — | — | Q04 and Q25 pass | Q18 pass | Q20, Q21 and D-N1–D-N4 pass | 0 | 110 / 124 checks; 111 / 111 excerpts verbatim. The 14 failures are explained in DEMO_STRATEGY.md §7.5 (8 come from everyday accounting and design phrasings without dictionary words). Semantic mode not run: model host blocked (DEMO_STRATEGY.md §7.4). Graded metrics are computed once the build runs the full eval. |
| 2026-12-11 | (no repo yet) | Harness hybrid run (`eval/results-hybrid.md`): Xenova/multilingual-e5-small q8 in Node, RRF k = 60, τ = 0.86, same 74 queries | 4 / 4 | — | — | — | Q04, Q25 pass; English sentences find Chinese sources by meaning | Q18 pass | All 10 negatives pass | 0 | 117 / 124 checks; 105 / 105 excerpts verbatim. Fixes C-IMG1, E-ACC1–3, E-UX1; regressions Q02 and the 記帳 expansion (DEMO_STRATEGY.md §7.4). Browser timing not yet measured. |
| 2026-12-11 | repo, first commit | Browser run (`eval/browser-test.md`, `eval/results-browser-hybrid.md`): the app's worker in headless Chrome, production build; query vectors from the browser, τ = 0.86 recalibrated (`eval/browser-calibration.md`) | 4 / 4 | — | — | — | Q04, Q25 pass | Q18 pass | All 10 negatives pass | 0 | 116 / 124 checks (Q17: R03 4th instead of 3rd); 104 / 104 excerpts verbatim; first visit, cache, blocked host, corrupted file and the off switch all behave as specified. Real phones, Safari, Firefox and the deployed site not yet tested. |
| 2026-12-12 | after cf1ad3c | Re-run of all three baselines after the R36 license text fix (D-75); Node passage vectors re-made with `harness/embed.mjs` | 4 / 4 | — | — | — | Q04, Q25 pass | Q18 pass | All 10 negatives pass (hybrid) | 0 | Unchanged: keyword + concept 110 / 124 (111 / 111 verbatim), Node hybrid 117 / 124 (105 / 105), Chrome 116 / 124 (104 / 104); the same checks fail as before |
| 2026-12-12 | implementation phase (D-77) | Held-out set (§2a, `eval/results-heldout.md`): 37 questions never used for tuning; browser query vectors; shipped core, τ = 0.86 | — | — | — | — | English → Chinese 2 / 7 in both modes | — | Off-topic N01–N11: 0 / 11 answered in both modes; edge case B01 answered wrongly in both | 0 | Right answer in top 3: hybrid 18 / 25, keyword + concept 11 / 25; first: 17 / 25 and 9 / 25; no answer: 6 and 13 |

---

## 11. Problem validation (from Phase 2; status to be filled in by the author)

| Quick test | Due | Status | Result (as collected) |
| --- | --- | --- | --- |
| Do DYU syllabi have enough content to map concepts? (10 syllabi, 3 colleges) | 11 Dec | Not yet reported | — |
| Does TronClass already search across courses or past semesters? | 11 Dec | Not yet reported | — |
| Can demo content be used legally? | 12 Dec | **Addressed by design** (DEMO_DATA_SPEC.md §7). One change: OpenStax became link-only because of its AI-ingestion terms. | — |
| Do students look for material outside their current course? (survey, target ≥ 30 responses, plus 5 interviews) | 13 Dec | Not yet reported | — |
| Is Uedu widely used at DYU? | 13 Dec | Not yet reported | — |
| Would some lecturers opt in to share? (2–3 lecturers; quote only with permission) | 15 Dec | Not yet reported | — |

With fewer than about 20 survey responses, present the results as early signals, not findings.

---

## 12. Future pilot measures for administrative value (not claimed now)

A pilot would need DYU approval and consent. It could measure:
- **Time to first useful result:** observed in sessions, compared with students' current methods.
- **Share of searches followed by an opened result,** and by a saved one.
- **Contributions:** submitted, approved and rejected (with reasons), and the review turnaround time.
- **Coverage:** courses and concepts with at least one permitted resource, per semester.
- **Takedowns:** number, reasons and response times.
- **Lecturer opt-in rate,** and retention of materials across semesters.
- **Support requests:** change in repeated material requests to departments or the library, where those offices can count them.

These measures define what "administrative efficiency" would mean. The project makes no claim about them until they are measured.
