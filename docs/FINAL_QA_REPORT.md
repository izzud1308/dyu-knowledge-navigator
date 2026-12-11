# Final QA and documentation report

Date: 2026-12-12 · Stage: submission preparation without the video (D-74) · Site: https://izzud1308.github.io/dyu-knowledge-navigator/ · Repository: https://github.com/izzud1308/dyu-knowledge-navigator

This report covers final website QA, the content and copyright review, the presentation, the source package and submission readiness. Every number below comes from a test run recorded in `eval/` or from the files themselves.

---

## 1. Deliverables of this stage

| Deliverable | File | State |
| --- | --- | --- |
| Presentation | `DYU-Knowledge-Navigator-presentation.pptx` (12 slides, speaker notes) and `.pdf` (1.46 MB, under the 1.8 MB budget) | Done. Slide 1 has a team placeholder |
| Source code | `DYU-Knowledge-Navigator.zip` (allow-list package, `npm run package`) | Done; see §6 for size |
| Website | GitHub Pages, deployed by GitHub Actions on every push to `main` | Live |
| QA and documentation | This file; PROJECT_STATE.md D-74, D-75 | Done |
| Explanatory video | — | **Postponed** (D-74). Script and production spec stay in DEMO_PLAN.md §2 and §5 |

The final submission ZIP (presentation, video, source, ≤ 10 MB) is assembled after the video.

---

## 2. What was tested

| Check | How | Result |
| --- | --- | --- |
| Unit and regression tests | `npm test` | 7 / 7 pass: keyword + concept 110 / 124; hybrid on browser-made vectors 116 / 124; leak test; zh-TW and en dictionaries with the same 666 keys |
| Search baselines | `harness/run.mjs` and `verify.mjs` (re-run 12 Dec after the R36 text fix) | Keyword + concept 110 / 124, 111 / 111 excerpts verbatim; Node hybrid 117 / 124, 105 / 105; Chrome hybrid 116 / 124, 104 / 104; 0 leaks in every run; the same checks fail as before |
| Reproducible hybrid check | `npm run eval:hybrid` from committed files only | 116 / 124, 0 leaks, also from a freshly unzipped package |
| Browser test | `scripts/browser-test.mjs`, headless Chrome on the production build | See `eval/browser-test.md`: no model requests before consent; first download, cache and re-rank; 66 queries embedded one per call; second visit makes no model requests; 390 × 844 without horizontal overflow; blocked model host → 「語意模型無法載入」 with keyword results; corrupted file refused; keyword-only setting makes no requests |
| Every route | `scripts/route-check.mjs`: 23 routes × zh and en × 1280 × 720 and 390 × 844 | 92 page views, no missing strings, no overflow, no page errors (the not-found page is short by design) |
| Contribution flow | `scripts/e2e-contribute.mjs`, keyword and `--hybrid` | Upload the sample PDF, extract, suggest, choose a license (nothing preselected), submit, approve: the note is first for Q23 in both modes, and first (hybrid) or second (keyword, as UI_SPEC expects) for Q24 |
| Interactions | `scripts/ui-check.mjs` | My Space rename and due date persist; Insights unit, semester and access filters change totals and gaps; Settings result-language, text size and clear history work |
| Live site | Chrome on the team's computer, deployed build | Main question, business question (hybrid) and the English PVD/CVD question give the documented results; 13 routes visited without console errors; every request returned 200; R36 shows its license and an Open OpenStax button |

Not tested: real phones, Safari, Firefox, and a clean Windows checkout from the ZIP (§7).

---

## 3. Issues found in this stage and fixed

| # | Issue | Fix |
| --- | --- | --- |
| 1 | R36 said its OpenStax book is CC BY 4.0; the book page states CC BY-NC-SA 4.0 | Description corrected; its one passage vector re-made; all baselines re-run (numbers unchanged) |
| 2 | OpenStax records had no link, although the interface says they are available as links | `url` and `publisher` added (pages checked); the viewer shows 開啟 OpenStax and the attribution line |
| 3 | About listed MIT OpenCourseWare and Wikipedia excerpts that are not in the data (R05, R08, R11 were never assembled) | Source text matches the corpus (D-75) |
| 4 | About called AI-inferred concept relations "real"; the data has none | Row reads 未啟用 / Not enabled, with the reason |
| 5 | About called contribution suggestions "AI suggestions"; they come from the glossary | Row describes glossary suggestions and the semantic duplicate check |
| 6 | Textbook record notes mentioned an unverified edition and a library link that does not exist | Notes corrected |
| 7 | The review page told reviewers the build "will switch to semantic vectors", and showed that note for a preloaded submission that was never checked | Accurate notes for the TF-IDF fallback and for the preloaded submission |
| 8 | An unknown course address said "This concept could not be found" | 「找不到這門課程。」 |
| 9 | Test runs left scratch result files in `eval/` | Ignored by git and left out of the ZIP |

Fixed earlier on 12 Dec (D-73): a newly approved note could be ranked before its vectors existed in hybrid mode; My Space editing; Insights filters; reproducible hybrid check.

---

## 4. Content and copyright review

| Content | Count | License | Labeled in the app |
| --- | --- | --- | --- |
| Synthetic course material (slides, exercises, labs), team-written | 18 | CC BY 4.0 | 合成示範 banner and badge |
| Student notes, glossary and study guides in fictional students' voices, team-written | 9 | CC BY 4.0 or CC BY-NC 4.0 | Provenance and license on every result and in the viewer |
| Restricted and DYU-internal stand-ins (R14, R15) | 2 | Marked all rights reserved / DYU internal to test permissions | 模擬串接 and access badges |
| Records without text: textbooks (R16, R17), OpenStax (R27, R36) | 4 | Link or bibliographic only | 這份資源只提供連結 |
| Figures and sample PDFs | Team-made | With their resources | — |

- **No third-party text is ingested.** No lecturer's real material, no student's real work, no exams, no textbook text.
- **People:** every persona is fictional and labeled (虛構); lecturers appear as 示範教師 A/B. Textbook authors appear only in bibliographic titles.
- **DYU facts:** college, unit and course names come from DYU's public overview and ColleGo, each with its checked date. No DYU logo is used.
- **Model:** multilingual-e5-small, MIT License, downloaded by the browser after consent, not distributed.
- **Code and fonts:** packages are MIT, ISC, BSD or Apache-2.0; fonts load from Google Fonts (OFL) and are not distributed. Details in `LICENSES.md`.
- **Secrets:** the package was searched for key patterns; none found. No LLM code (D-55).
- **Open:** the human technical review of `content/` by subject (each resource shows "needs a human technical review" until then), and the team's choice of a license for the project code.

---

## 5. Known limitations

- Phones were emulated in Chrome (390 × 844, touch, slower main thread); no real phone, Safari or Firefox test yet.
- The semantic model is a one-time download of about 135 MB, and a tab with the model loaded used about 1.1 GB in headless Chrome (`eval/browser-test.md`). Low-memory devices may prefer keyword + concept mode (Settings).
- Collections, history and submissions live in one browser; they are not shared between devices or users.
- Not built (P1 polish, out of scope for this round): full command palette, type-ahead suggestions, library catalogue links for textbook records, AI-inferred concept edges, a 儲存 action on the Concept page.
- The result-language preference reorders results; it does not filter.
- Fonts come from Google Fonts; offline, the app uses system fonts.

---

## 6. Package and size budget

| Part | Size | Budget (IMPLEMENTATION_PLAN.md §7) |
| --- | --- | --- |
| Source ZIP (193 files) | 2.3 MB | Code + data + docs planned at about 1.9 MB |
| Presentation PDF | 1.46 MB | ≤ 1.8 MB |
| Video | — | ≤ 5.5 MB |
| **Final archive, estimated** | **≤ 9.3 MB** | 9.5 MB hard stop, 10 MB limit |

The margin is small. If the video comes out large, the first saving is the three full-size figure originals in `content/figures/` (about 0.6 MB; the app uses only the 960-pixel copy), then the older evaluation runs in `eval/` (first to sixth runs).

---

## 7. Submission readiness (IMPLEMENTATION_PLAN.md §8)

| Item | State |
| --- | --- |
| `npm ci && npm run build && npm test` on a clean Windows checkout from the ZIP | **To do (team):** verified on Linux from the unzipped package only |
| Demo questions work on the hosted site and locally | Done |
| Leak test passes; nothing restricted for P-LIN or P-GUEST | Done |
| Synthetic and simulated items labeled; About lists real versus simulated | Done (About corrected, D-75) |
| No secrets or personal data in the ZIP; no LLM code | Done |
| ZIP ≤ 9.5 MB; video and PDF open on another computer | Source and PDF done; final archive after the video |
| Registration form: problem description option C | Text ready in DEMO_PLAN.md §6; the team submits it |
| Every screen complete in zh-TW and English | Done (i18n test) |
| Video with burned-in zh-TW subtitles | Postponed (D-74) |
| Slides quote only measured numbers | Done (slide 11 cites `eval/results-*.md`) |

**Before the final submission (team):**
1. Fill in team names and departments: About (`about.team.placeholder` in UI_COPY.md, then `npm run i18n`) and slide 1.
2. Produce the video (DEMO_PLAN.md §2, §5). In the recording browser first run 重設示範資料 in Settings, switch to 中文, turn on semantic search once and wait for 混合檢索. The team's own Chrome still holds a note approved during testing.
3. Technical review of `content/` by subject; then update each `authoring_note`.
4. Choose a license for the project code, or state that it is shared for the competition review only (LICENSES.md §1).
5. One real phone, Safari and Firefox.
6. A clean Windows checkout from the ZIP.
7. Assemble the final ZIP: presentation PDF, video, source; check it is ≤ 9.5 MB.
