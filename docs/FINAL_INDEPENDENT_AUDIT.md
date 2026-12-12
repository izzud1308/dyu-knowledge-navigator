# Final independent audit: DYU Knowledge Navigator 大葉知識導航

Date: 2026-12-12 · Baseline: repository `main` at commit e47dd21, which is also what GitHub Pages serves · Deadline: Fri 18 Dec 2026, 23:00 Taiwan time

The auditor (Claude) designed and built most of this project. The brief was to challenge that work, not defend it. Nothing was changed, committed or deployed during the audit. Recommendations, with effort and risk, are in `IMPROVEMENT_ROADMAP.md`.

**Evidence tags used throughout**

- **[V] Verified in this audit:** I read the code or files, ran a test, or looked at the live site on 12 Dec.
- **[R] Reported earlier:** taken from `eval/`, `FINAL_QA_REPORT.md` or earlier sessions and reused without re-running.
- **[P] Potential:** plausible, but not demonstrated.

**What was done**

- Compared GitHub `main` with the local copy. Searched the repository and the live site for the participant details.
- Re-read the official poster and the registration-form fields you transcribed on 10 Dec.
- Read the search core (`src/search/core.mjs`), the τ calibration report and every failing evaluation check.
- **New:** wrote 37 held-out questions before running them, with expected answers taken from the corpus topic map. Ran them in both modes through the shipped search code, with the shipped passage vectors and the pinned model (Appendix A).
- Opened the app in a clean browser at 1280 × 720, 820 × 1180 and 390 × 844, measured horizontal overflow, and ran an axe-core WCAG 2.1 AA scan on 10 routes plus a keyboard check.
- Ran `npm test`, `tsc`, `npm audit`, and measured bundle sizes and code metrics.
- Reviewed the 12-slide deck as built on 12 Dec. Your updated deck was not available.

**Not tested:** real phones, Safari, Firefox, screen readers, a clean Windows build from the ZIP, slow networks, and your updated deck.

---

## 0. Verdict

The core of DYU Knowledge Navigator works, and the project is honest about what it is. On 25 questions it had never seen, hybrid search put a right answer in the top three for 18. Keyword search managed 11. Neither mode gave a confident answer to any of 11 off-topic questions. The trust design suits a university audience: it quotes instead of generating, applies permissions before ranking, records licences and labels everything synthetic. The engineering is careful: a single search core shared by the app and the tests, integrity-checked model downloads, a working fallback and reproducible evaluations.

It is **not competition-ready yet.** Most of the reasons are cheap to fix:

1. **Participant details are missing.** They are not in the repository or on the live site, and the product says "the team" in 14 interface strings and all 33 resource notes. [V]
2. **The landing page breaks on phones.** On a 390 px screen the home page is 525 px wide. Our own tests reported "no overflow" because they measured against the widened viewport. [V]
3. **The default mode fails half of natural questions.** A visitor who declines the 135 MB download searches in keyword mode, where 13 of 25 natural questions return 「沒有足夠的來源」. [V]
4. **Rule-based features are labelled as AI.** Contribution suggestions and "AI-inferred related courses" are rules. The atlas legend implies AI-inferred links that don't exist. The no-results message claims 7 colleges and 29 courses; material exists for 3 and 19. [V]
5. **Two headline claims go beyond the evidence.** "Ask in English, find Chinese material: Yes" (2 of 7 new English questions succeeded) and "every discipline" (3 of 7 colleges; 61% of resources are Engineering). [V]
6. **The administrative story is thin.** The registration form asks about an administrative process; the deck leads with a student search story and covers administration on 2 of 12 slides. [V; judgement]
7. **No evidence from DYU users.** The need rests on desk research. [V]

| Category | Score | One-line reason |
| --- | --- | --- |
| Product concept | 7 / 10 | Real, well-differentiated problem; supply of content and student demand unproven |
| Competition alignment | 6 / 10 | Defensible under Administration + Campus Life, but the story leads with search, not the administrative process |
| Innovation | 7 / 10 | Concept-first discovery + atlas + governed contributions is distinctive; the techniques themselves are known |
| AI implementation | 6 / 10 | One real model used well; cross-language weak; τ on a knife edge; several rule-based features labelled AI |
| Search quality | 6 / 10 | Hybrid 72% right answer in the top three on new questions, 0 false answers; keyword 44%; English → Chinese 2 of 7 |
| Software architecture | 7 / 10 | Clean, modular, testable, static; permissions only in the browser; everything loaded client-side |
| Code quality | 6 / 10 | Strict TypeScript, consistent naming; dense JSX, 432 inline styles, no error boundary, few unit tests |
| UI/UX | 6 / 10 | Clear search-first flow with strong trust cues; weak first-visit path, broken phone landing page, crowded results |
| Visual design | 7 / 10 | Calm, consistent, credible jade palette; a little generic; badge-heavy |
| Data quality | 4 / 10 | Excellent provenance and licensing, but tiny (216 short passages), 3 of 7 colleges, still unreviewed |
| Technical reliability | 6 / 10 | Strong fallbacks and tests, but tests missed the phone bug; no error boundary; real devices untested |
| Presentation quality | 6 / 10 | Professional and honest, but English-first, dense, admin story late, two overclaims, no visible "AI moment" |
| **Overall competition readiness** | **5 / 10** | Solid product held back by fixable credibility and first-impression issues; about 7 after the P0 fixes |

---

## 1. Baseline and participant details

- **[V] Repository:** GitHub `main` is e47dd21 with no later commits or other branches. The last deploy run is that commit. No file contains the participant's name or student ID.
- **[V] Live site:** checked in your Chrome on 12 Dec. The About page reads: "Team — [Team member name], Da-Yeh University [Department]".
- **[V] Deck:** the version built on 12 Dec still has "Team: [member names], [department], Da-Yeh University" on slide 1. Your updated deck could not be checked.
- **[V] "Team" wording.** For one person, "the team" is inaccurate, and judges will read it next to a form that lists one representative and no second member. It appears in:
  - 14 interface strings, including `about.team` (團隊 / Team), `concept.card.def` ("Definition written by the team"), `viewer.field.status.curated` and `taught.note`;
  - all 33 `authoring_note` fields ("Team-written …"), which show on every resource page;
  - two record notes, `LICENSES.md`, the README, slide 1 and several speaker notes.
- **[V] Rules:** the poster allows individual entries ("Individual or team entries are welcome (1–2 students per team)").
- **Privacy:** the student ID belongs on the registration form, and on slide 1 only if you want it there. It does not need to be on the public website or in the public repository.

---

## 2. Product concept

**Is the problem worth solving? Yes.** Course knowledge is split by design: the LMS by course, the library by published work, notes by person. Questions that cross disciplines, like a business student's dark photo, have no obvious place to start. This is a recognised problem in universities. [judgement]

**Is it important at DYU? Not demonstrated.** The evidence is Phase 1 desk research of DYU's public systems. There are no interviews, survey answers or usage data. The deck correctly labels the student-side effects as hypotheses, but "Did you ask students?" is a likely judge question and the current answer is no. [V: deck slide 2 note, PROJECT_STATE]

**Is the solution appropriate? Mostly.** Concept-first search, opening at the exact page, and quoting sources are the right shape for "find without knowing where". The governance layer answers the real blocker, which is rights. The weakest part is where content comes from:

- **[V] The content students want most is excluded on purpose.** Past exams and answer keys are blocked by exam flags and attestations (`EXAM` list in `src/contribute/suggest.ts`). That is right for academic integrity, but it removes the strongest reason to visit. Value then depends on notes and lecturer material.
- **[V] Contributing takes six steps with a licence choice.** That is good governance, but there is no incentive design (credit, recognition, a course link), and friction suppresses contributions.
- **[V] Lecturer opt-in depends on DYU policy and on lecturers' willingness.** No evidence of interest exists yet.

**Differentiation is real** but partly unverified. TronClass works per course, Uedu tutors inside a course, the library covers published works, and AI notebooks explain files you already have. Navigator discovers DYU's own material across all of these, with permissions. The comparison is hedged honestly, but the strongest competitor's search capability is marked "Not verified".

**Is it too complicated?** The core is focused; the build is broad: 13 screens for one person. Collections with due dates and checklists (My Space) are a study planner, outside the proposition. Settings shows a disabled "AI explanations" section and low-memory and data-saver options that judges won't need. None of this is harmful, but each extra screen needs explaining and can hold a bug. **Freeze scope and leave peripheral screens out of the demo.**

**Long-term vision:** a plausible staged path (validate, pilot, expand, mature) with proposed owners, the Library and Academic Affairs. Missing: a content-supply plan and an adoption target.

**Would students use it?** Only with enough content. In the demo, 4 of 7 colleges have no material, so their students get 「沒有足夠的來源」. In a pilot, usefulness depends on loading complete material for a few courses. [V for the demo; P for a pilot]

**Repositioning:** keep the concept, and tell the same product in the order the registration form asks for: *a governed course-knowledge commons for DYU. Administration gets a registry and a licensing-and-review workflow; students get concept search across courses.*

---

## 3. Competition alignment: a judge's view

**Facts [V]** (poster, plus the form fields you transcribed on 10 Dec):

- **Three themes; enter one or combine several:**
  - Smart Campus Administration: "Improve administrative efficiency and enhance student services".
  - Smart Campus Facility Information: "…campus buildings, classrooms, and public facilities".
  - Smart Campus Life: "Improve students' everyday campus experiences".
- **What the competition rewards:** identifying real-world campus needs, innovative and feasible solutions, and integrating AI into campus life.
- **Entries:** individual or 1–2 students. A fully functional system is not required. Outstanding proposals may be matched with university departments.
- **The form asks for:** representative, department, student ID, email, an optional second member, a campus administrative process issue in 50 characters or fewer, and a ZIP of 10 MB or less. No rubric is published.

**How the project fits each criterion:**

| Criterion | Assessment |
| --- | --- |
| Administration | **Moderate fit.** The form statement (課程教材與學習資源缺乏全校統一的管理、授權與檢索機制，跨課跨學期查找困難。) names a genuine administrative gap: governing shared resources and licences. The product implements the workflow: submission, checklist review, licence record, publication, takedown and a coverage view. But the deck and demo lead with a student search story. Administration appears on slides 2 and 10 only, with no before-and-after process view and no administrative outcome. A judge looking for administrative efficiency may see an academic search engine. |
| Campus Life | Good fit: everyday studying. |
| Facility Information | No fit, and correctly not claimed. |
| Real-world need | **Weakest point:** no user evidence. |
| Innovative and feasible | **Strong.** Feasibility is unusually concrete: it is deployed, free and static. It is also distinctive among entries that are likely to be chatbots. |
| Integrates AI | Real but modest, and partly hidden. The machine learning is one embedding model. The most visible "AI" labels sit on rule-based features (§4.1), which is risky in an AI competition. |

**Better framing fixes most of this without changing the product:**
1. Lead with the administrative process: the registry, the licensing and review workflow, takedown and coverage reports.
2. Show AI where it is real: meaning-based search, and duplicate detection for reviewers.
3. Then show the student value.

Don't claim organiser approval or department adoption. **Score: 6 now; 7–8 is reachable through framing alone.**

---

## 4. AI and search engine audit

### 4.1 What is AI, deterministic, curated or simulated [V: code]

| Feature | What it really is | How the app labels it | Verdict |
| --- | --- | --- | --- |
| Meaning-based (hybrid) search | multilingual-e5-small embeddings, cosine similarity, rank fusion | 語意搜尋 | Correct |
| Duplicate check on contributions and review | e5 similarity ≥ 0.97 when the model is ready; labelled TF-IDF otherwise | 語意相似 / TF-IDF note | Correct |
| Keyword search | BM25 | 關鍵字 | Correct |
| 理解為 (query understanding) | Matches against a 39-concept alias dictionary | About: rules, not AI | Correct |
| Concept expansion and cross-language matching | Curated bilingual glossary | About: glossary | Correct in the app; the deck implies more (§9) |
| Source excerpts | Sentences picked by word overlap | 「非 AI 生成」 | Correct; but the selection is not meaning-based |
| Contribution suggestions (concepts, courses, type, language) | Glossary matches, shared-concept votes, a fixed type of "note", a character ratio | 「AI 建議」 badges, step 3 「AI 建議」, reviewer column 「AI 建議」, privacy note "come from the model" | **Mislabelled** |
| Related courses (Course page) | Overlap of curated concept sets | "AI-inferred related courses, unconfirmed" | **Mislabelled** |
| Concept relations | 37 curated edges | Home and Concept legends show an "AI-inferred" style; the home preview draws a curated *related* edge dotted, matching that legend | **Misleading** |
| Exam flags | Keyword list (期中考, 解答, …) | Integrity flag | Correct |
| Sign-in, roles, LMS, access requests | Simulated, labelled | 模擬 | Correct |
| AI explanations (LLM) | Not enabled | 未啟用 | Correct |

**Conclusion:** the only machine-learned component is the embedding model, used for search and the duplicate check. That is a legitimate, defensible AI core. But the interface labels rule-based parts as AI, which contradicts its own About page. Calling a dictionary lookup "AI suggestion" is the kind of claim a judge can disprove with one question.

### 4.2 Architecture and ranking [V: `core.mjs`]

**How it works:**
- **Keyword ranking:** BM25 (k1 1.2, b 0.75) over word and bigram tokens, with titles counted twice and concept aliases added at weight 0.6. Matches are boosted by multiplication: concept ×1.15; type, derivation and intro ×1.1.
- **Hybrid ranking:** reciprocal-rank fusion (k = 60) of the BM25 top 50 and the meaning-based top 50, then the same boosts.
- **Evidence gate:** the top fused result must have a linked concept, cover at least 50% of the query's IDF, or have similarity ≥ τ. Otherwise the user sees 「沒有足夠的來源」.
- **Listing rule:** a passage is listed if it shows a concept, a query word, a curated part, or similarity ≥ τ.
- **Excerpts:** sentences with two or more matched words that cover at least 35% of the query's IDF. They show only when the gate passes and at least two sentences qualify.

**Assessment:** this is appropriate for a 216-passage demo. It is simple, explainable, fast, testable, and the same code runs in the tests. Rank fusion is robust, the gate prefers precision to recall, and the evidence is extractive. Six weaknesses:

| | Weakness |
| --- | --- |
| a | **One global τ on raw cosine.** e5 similarities are compressed (most pairs fall between 0.75 and 0.90) and vary by query. English-to-Chinese pairs score about 0.05 lower than same-language pairs. One τ therefore trades cross-language recall against same-language precision. |
| b | **The gate checks only the top fused result.** P08, 「AI 畫圖是怎麼做到的？」: R32 ranks first with similarity 0.857, just under 0.86, so a correct answer is rejected. |
| c | **Off-topic passages fill the tail.** Any passage with similarity ≥ τ is listed. Examples from the calibration report: R29 slide 9 (finding unusual transactions) for an AI-interface usability question, and R37 slide 7 (a histogram example) for 「調整分錄 練習」. The interface explains them as 「語意相近」, which overstates. |
| d | **Excerpts are chosen by word overlap,** so in hybrid mode they fail exactly where meaning-based search succeeds. Failing check E-ACC1: no excerpts for an everyday accounting question that hybrid search ranks correctly. |
| e | **No typo tolerance.** K01, "histgram equalisation", fails in both modes. |
| f | **It won't scale as is.** The index, all text and all vectors load into the browser, and meaning-based scoring is a linear scan. That's fine up to a few thousand passages; a pilot would need a server-side index (AI_ARCHITECTURE.md describes one). |

### 4.3 Held-out evaluation (new) [V]

**Method:**
- 37 questions were written before any of them was run (Appendix A). Expected answers came from resource titles and concept tags.
- They ran through the shipped search code with the shipped passage vectors.
- Query vectors came from the same pinned model in Node, one query per call. That is not the browser runtime, so expect small numeric differences.

| Group | Questions | Keyword + concept: right answer in top 3 | Hybrid: right answer in top 3 |
| --- | --- | --- | --- |
| Chinese paraphrases, no glossary words | 13 | 5 | **12** |
| English questions, Chinese material | 7 | 2 | 2 |
| Short, abbreviated or misspelled | 5 | 4 | 4 |
| **All answerable** | **25** | **11 (44%); 13 return nothing** | **18 (72%); 6 return nothing** |
| Right answer ranked first | 25 | 9 | 17 |
| Off-topic (campus services, subjects not in the corpus): wrongly answered | 11 | 0 | 0 |

**What the numbers show:**
- **The margin around τ is about 0.005 on new questions.** Off-topic similarity peaks at 0.859 (「微積分的極限要怎麼算？」) against τ = 0.86, and a correct answer was rejected at 0.857.
- **The model doesn't place English questions near Chinese passages.** The failed English-to-Chinese questions have best similarities of 0.796–0.821. Success depends on glossary terms: E03 (sputtering) and E04 (assets and equity) worked.
- **Result tails are noisy.** 13% of top-five results in both modes came from a college unrelated to the question, for example sputtering notes for an app-usability question and a vacuum-lab manual for an internal-control question.

**Interpretation:** the semantic model adds real value. On Chinese paraphrases, the right answer reaches the top three for 12 questions instead of 5. Abstaining from off-topic questions works very well. But cross-language retrieval, a headline claim, is weak, and τ sits on a knife edge.

### 4.4 Is τ = 0.86 justified?

It was calibrated on 12 development checks (4 answerable, 8 off-topic). Every τ from 0.84 to 0.90 passed them, and 0.86 was picked by reading the listed results (`eval/browser-calibration.md`). On new questions, both the off-topic peak (0.859) and a correct answer (0.857) sit right at τ. **Reasonable as a demo setting; not robust.** Better options:
- separate thresholds for same-language and cross-language matches; or
- a rule relative to each query, such as beating that query's median similarity by a margin;
- either one recalibrated on held-out questions that were never used for tuning.

### 4.5 Systematic false negatives and false positives

- **False negatives:**
  - English questions over Chinese material, unless they use glossary terms (E01, E02, E05–E07; evaluation Q02 and E-ACC4);
  - everyday wording in keyword mode, which is the default first-visit mode;
  - typos.
- **False positives:**
  - per question: 0 of 21 off-topic questions answered (10 in the evaluation set, 11 new);
  - per passage: off-topic tail results listed as 「語意相近」.

### 4.6 The existing failing checks [V: `eval/results-browser-hybrid.md`, `eval/results-final.md`]

**Fundamental (design or model limits):**
- **Cross-language ranking.** Q02: an English "semiconductor doping" query ranks R06 4th and R07 7th. E-ACC4: for an English utility-bill question, R24 is not in the top five.
- **Word-overlap excerpts.** E-ACC1: no excerpts are shown.

**Acceptable slips:**
- Q01: passage 14 chosen instead of 8–10.
- Q17: rank 4 instead of the top three.
- C-ACC1: rank 5.
- E-ACC5: passage order.

**Keyword-mode failures:** 6 of the 14 are gate failures on paraphrased questions (C-IMG1, C-SEMI1, E-ACC1, E-ACC2, E-ACC3, E-UX1). That is by design and is the reason hybrid exists, but keyword is also the mode a first visitor gets.

### 4.7 Overfitting

The 74 queries and 124 checks were written by the same author as the content. The system was then tuned across at least seven recorded runs (`results-first-run` … `results-sixth-run`, `results-final`), adjusting glossary aliases, noise-word lists and τ along the way. **So 116 / 124 is a development score, not a measure of how the system handles unseen questions.** The held-out 72% is more honest, and still optimistic: same author, same tiny corpus, unusually short passages.

### 4.8 The model, and lightweight alternatives

multilingual-e5-small q8 (118 MB of weights plus a 17 MB tokenizer, MIT licence) is a sensible choice for the browser: small, multilingual and freely licensed. Its weakness here is how it aligns English with Chinese at this size. Options worth a measured trial, not blind adoption:

1. **Keep e5-small, but embed each passage together with its bilingual concept labels.** No model change, and likely better English-to-Chinese matching for tagged passages.
2. **Try paraphrase-multilingual-MiniLM-L12-v2,** which is similar in size and trained on parallel text for cross-language similarity.
3. **Avoid larger models** (e5-base, bge-m3); they are too heavy for phones.

Any change means re-embedding, recalibrating τ on held-out questions, and re-running the browser tests. That isn't advisable this week unless the cross-language claim is essential.

### 4.9 Value beyond keyword search

**Yes, and it's measured:** 7 more right answers in the top three on 25 new questions, mostly Chinese paraphrases. This is the strongest honest AI evidence the project has, and it isn't in the deck.

### 4.10 Fallback

- **[R] Fallback is tested.** Without the model the app runs keyword + concept search with a clear mode label. `eval/browser-test.md` (12 Dec) covers a blocked model host, a corrupted file and the model turned off.
- **[V] But that mode is weak on everyday wording:** 44% right answers in the top three on new questions.

### 4.11 Concept Atlas and course relations [V]

The atlas has 39 concepts and 37 curated edges (21 prerequisite, 9 part-of, 7 related), 29 courses and 6 course-sequence links taken from numbered course series. It is small, accurate and honestly sourced. The "AI-inferred" layer exists only in the legends.

### 4.12 Contribution and review workflow [V, plus R for the end-to-end runs]

**What is real:**
- text extraction from PDF, Markdown and text files, in the browser (pdf.js);
- concept and course suggestions (rule-based) and exam-word flags;
- the meaning-based duplicate check;
- a licence step with nothing preselected, plus attestations;
- a reviewer checklist;
- approval making the note searchable, tested end to end in both modes [R, 12 Dec].

Storage is local to the browser (demo). The labelling issues are listed in §4.1.

---

## 5. Code quality and software architecture

### 5.1 Structure [V]

- **Stack:** Vite, React 19 and strict TypeScript, organised as pages, components, store, search, data and workers.
- **One search core** runs in both the app and the test harness, so the tested code is the shipped code. This is the project's best engineering decision.
- **Data pipeline:** `content/` (Markdown with front matter, JSON atlas) → `scripts/build-data.mjs` → `public/data`. Embeddings come from `scripts/embed.mjs`; interface text is generated from `UI_COPY.md`.
- **The model runs in a web worker.** Downloads are pinned to a revision, checked by sha256 and size, and cached.
- **Deployment:** a static site through GitHub Actions running `npm ci`, `npm test` and the build.

**Assessment:** modular enough for a pilot, and not over-engineered.

### 5.2 Code quality [V]

- `tsc` passes in strict mode. No raw hex colours in components; naming is consistent.
- **Readability debt:**
  - 432 inline `style={{…}}` props, against the project's own rule 10;
  - many JSX lines over 200 characters (29 in `Search.tsx`);
  - large page components: `Search.tsx` 28 KB, `Contribute.tsx` 24 KB, `Resource.tsx` 21 KB.

  Another developer would find changes risky.
- **No linter** is configured.
- **No error boundary.** Any exception in a page blanks the whole app. Two pages crashed with React error #185 during the build before they were fixed; a boundary would have contained that.
- Data-load errors (a banner) and model failure (the fallback) are handled.
- Minor duplication: the localStorage availability probe is repeated in three stores.
- **Methodology inconsistency:** `harness/embed.mjs` embeds in batches of 16, against rule 8b, so the Node baseline (117 / 124) uses vectors made differently from the shipped ones. The Chrome figure (116 / 124) is the one that represents the product.

### 5.3 Testing [V]

- `npm test` runs 7 tests and they pass: keyword and hybrid baselines, two leak tests and three i18n checks.
- The browser scripts (routes, end-to-end contribution, UI check, browser test) are valuable but need Chrome and are not in CI.
- **A demonstrated gap: the phone overflow check cannot fail.** It compares `scrollWidth` with `innerWidth` under mobile emulation, which widens `innerWidth` to the content. That is why the home-page overflow went unnoticed.
- There are no unit tests for stores, extraction or suggestions, and no visual regression tests.
- The evaluation set was development-only until this audit's held-out set.

### 5.4 Security and privacy

| Area | Finding | Risk |
| --- | --- | --- |
| Secrets | None in the repository or ZIP (pattern scan, 12 Dec). No API keys are needed. | None |
| Unsafe rendering | One `dangerouslySetInnerHTML`: KaTeX output for `$…$` (KaTeX's `trust` is off by default) | Low |
| User content | Stays in localStorage and renders as React text. pdf.js is 4.10.38, after the 2024 font-handling fix; files are capped at 10 MB. | Low |
| Permissions | **Enforced only in the browser.** The restricted stand-ins (R14, R15) are in the public `corpus.json` that every visitor downloads. GOVERNANCE.md says "not a security boundary"; the About page and the deck don't. | Acceptable for synthetic data; a disclosure gap |
| Roles | The persona switcher is not authentication (labelled simulated) | Acceptable for a demo |
| Model download | Pinned revision, size and sha256 check per file, consent first, no remote fallback | Good |
| Third parties | Hugging Face (after consent); Google Fonts on every visit (About mentions fonts) | Low |
| Headers | GitHub Pages sets no CSP, and there is no `<meta>` CSP | Low; recommended |
| Dependencies | `npm audit`: 2 critical, 3 high, 1 moderate, 1 low. All are in Node-only or development packages (vitest, tinypool, sharp and libvips, tar) or low severity (KaTeX); none reaches the browser. | Low; explain or upgrade the dev packages |
| Storage | localStorage only, with clear-data controls; no handling for a full quota | Low |
| Student ID | Keep it off the public site and repository | Privacy |

### 5.5 Performance [V; R for memory]

- **Loaded up front:** the main bundle is 891 KB (275 KB gzipped) plus 17 KB of gzipped CSS, with no per-route splitting. React, Radix and KaTeX are all in the main chunk.
- **Loaded only when needed:** the PDF reader (98 KB gzipped) and the model worker (228 KB gzipped).
- **The model:** a 135 MB one-time download, and about 1.1 GB of tab memory once loaded [R]. On mid-range phones the first visit is fine without the model; with it, memory is the risk, and real phones are untested.

---

## 6. UI/UX, visual design and accessibility

### 6.1 Visual identity [V: screenshots]

- **The system:** jade green (the #098C6E family) on a green-tinted off-white; ink-coloured text; amber for demo and synthetic labels; Noto Serif TC for display headings; Noto Sans TC and IBM Plex for body text.
- **It suits the subject:** calm, academic and trustworthy. Green appears sparingly (main button, active navigation, links, mode dot), so it is neither dominant nor oversaturated.
- **Risk:** it reads as a well-made SaaS template, with nothing DYU-specific. Leaving out the DYU logo is right; the 知 mark is plain. It looks more like a credible university service than a student prototype, and the amber 示範 and 虛構 badges correctly remind viewers it's a demo.
- **Consistency** across pages is high (tokens and shared nv- components). The blue consent card is the one element outside the palette.

**Recommendation: keep green, polish rather than redesign.**
1. Put less chrome above the results.
2. Use fewer simultaneous badges, for example by merging licence and provenance into one chip with details on demand.
3. Label the meaning meter (高 / 中) instead of bars alone.
4. Draw the consent card in a jade tint so it looks native.
5. Use the serif for page titles consistently.

### 6.2 Layout and hierarchy [V]

- **Search box:** excellent prominence on Home and Search.
- **Results at 1280 × 720 are crowded:**
  - the header, search box, 「理解為」 row and filter row take about 44% of the height, so one result is visible before scrolling;
  - the 「同時搜尋」 expansion list exposes system internals;
  - the excerpt panel repeats the first result's highlighted sentence.
- **Result cards** have five rows: title and locator, metadata, snippet, why-matched chips, then badges and actions. Rich, but dense.
- **Typography:** clear hierarchy. The 13 px grey metadata passes the contrast check.
- **Home atlas preview:** the 「屬於」 edge label overlaps its connector, and a curated *related* edge is drawn dotted, like the "AI-inferred" legend entry.

### 6.3 User experience [V]

- **A first-time student understands it immediately.** The hero line 「找到大葉的知識，不必先知道它在哪裡。」 states the promise, and the main path is intuitive: type, see results, open at the slide or page.
- **Results, sources and concepts are mostly distinct,** but on Search the result list, the excerpt panel and the concept card compete for attention.
- **Confusing labels:** 依資源 / 依段落, 理解為, 存取, 來源類型, the 語意相近 bars (no scale), and the "Demo persona" switcher.
- **The consent copy leads with costs** (135 MB, 1 GB of memory). That nudges a judge to click 先不要, which lands them in the weaker mode.
- **The weak state:**
  - **Helpful:** related-concept chips, browse and share actions, and the consent card above it on Search.
  - **Wrong:** its coverage claim (§7).
  - **Missing:** it never says that turning on semantic search lets you search in everyday words.
- **Contribution:** six labelled steps; clear, but long. The licence is never preselected, which is right.
- **Review and Insights** require switching persona in the header, which judges won't discover on their own.
- **Empty and error states** exist: a data-error banner, not-found pages and the weak state.

### 6.4 Responsive design [V]

| Size | Result |
| --- | --- |
| Desktop, 1280 × 720 | Fine |
| Tablet, 820 × 1180 | Fine (Home, Search) |
| Phone, 390 × 844 | **Home is 525 px wide.** The hero text and search field reach 418 px and the atlas preview reaches 525 px, so the landing page is zoomed out or scrolls sideways. On the R37 viewer, slide-list items extend past 390 px inside a scroll container, without page overflow. Other routes are fine. Navigation moves to a bottom tab bar. |

Mobile performance is covered in §5.5; real devices are untested.

### 6.5 Accessibility [V]

- **Automated scan:** axe-core with WCAG 2.1 A and AA rules on 10 routes found one violation. Its impact is critical: the results container has `role="list"` with `<article>` children.
- **Keyboard:** the skip link comes first, focus rings are visible and the order is logical.
- **Other support:** page language set (zh-Hant-TW / en), bilingual alternative text, large-text and reduced-motion settings.
- **Not tested:** screen readers, 200% zoom, colour-blind simulation of the meaning meter.

---

## 7. Data, content and academic credibility [V]

**What the corpus is:**
- **Composition:** 33 resources:
  - 18 synthetic (written for the demo with AI assistance);
  - 9 original notes in fictional students' voices;
  - 2 simulated restricted stand-ins;
  - 2 bibliographic records;
  - 2 OpenStax links.
- **Size:** 216 passages, median 54 characters, mean 80, 17,326 characters in total: roughly ten printed pages.
- **By college:**
  - Engineering 20 (61%), Management 8, Design and Arts 5.
  - International College, Biotechnology and Resources, Tourism and Hospitality, and Nursing and Health have none.
  - 19 of the 29 courses in the atlas have material.

**Quality:**
- **Accuracy:** spot-checked material is correct; all four answers in the R25 adjusting-entries exercise are right. But every one of the 33 resources still shows "needs a human technical review before release".
- **Licensing and provenance are excellent.** Every item carries a licence, provenance, access level and AI flags; synthetic and simulated labels show on screen; the OpenStax records are handled correctly (pages checked 12 Dec).
- **Realism:** passages are one to three sentences. Real lecture slides and PDFs are longer and noisier, so the ranking, the gate and τ would need retuning on real material.

**Claims that go beyond the evidence:**

| Claim | Where | Evidence |
| --- | --- | --- |
| 「示範資料涵蓋 7 個學院、29 門課程的教材」 | No-results message | **False:** 3 colleges, 19 courses |
| "Ask in English, find Chinese material: Yes" | Deck slide 4 | 2 of 7 new English questions; works for glossary concepts |
| "Every discipline, in either language" | Deck slide 7 title | 3 of 7 colleges; cross-language is limited |
| "One University. Every Discipline. One Search." | Tagline | Acceptable as a vision, provided the deck says plainly that the demo covers three colleges (slide 7's note does) |
| University-wide discovery | Product story | The architecture supports it (an atlas of 7 colleges and 45 units); the dataset doesn't demonstrate it |

**Demonstration scenarios:** the deep dive works as described in hybrid mode; the business example works only in hybrid mode; PVD/CVD works in both thanks to the glossary.

---

## 8. Features

| Feature | Useful? | Complete and working? | Serves the main idea? | Recommendation |
| --- | --- | --- | --- | --- |
| Home | Yes | Yes, except the phone layout | Yes | Fix the phone layout |
| Search | Core | Yes; the default mode is weak on everyday wording | Core | Fix the consent and weak-state copy; reduce density |
| Results (why matched, excerpts) | High trust value | Yes; excerpts use word overlap; noisy tail | Yes | Keep; tighten the 「語意相近」 listing later |
| Resource viewer | Yes (exact page) | Yes | Yes | Keep |
| Explore | Medium: orientation, but shows the gaps | Yes | Supports "university-wide" | Keep; word the empty colleges kindly |
| Course | Medium | Yes; mislabelled related courses | Supports the atlas | Relabel |
| Concept Atlas | High for the story | Yes; legend implies AI edges | Core differentiator | Fix the legend |
| Contribute | High for governance | Yes (local only) | Core (administration) | Relabel 「AI 建議」 |
| Review | High for the admin story | Yes | Core (administration) | Show it in the demo; relabel |
| My Space | Low to medium | Yes | Peripheral (a planner) | Freeze; leave out of the demo |
| Insights | Medium to high for administration | Yes (filters) | Admin story | Show it in the demo |
| Settings | Necessary (model, data) | Yes; the disabled AI section is clutter | Support | Optionally hide the disabled section |
| About | High for honesty | Participant placeholder; no browser-enforcement note | Trust | Fill in the participant; add one sentence |

**No new features are needed.** The highest-value changes are fixes: the phone layout, the first-visit flow and the labels.

---

## 9. Presentation and product story [V: the deck as built on 12 Dec]

**Strengths:**
- a clear arc: problem, gap, solution, demo, trust, administration, evidence, roadmap;
- real screenshots and honest numbers;
- speaker notes and consistent design.

**Weaknesses:**

1. **Language.** Body text is English with Chinese subtitles. For a DYU panel, the key claims should read in Chinese first, or in both.
2. **Density.** Slides 4, 8, 9, 10 and 11 are text-heavy, with 11 pt captions.
3. **The administrative story comes late** (slide 10), given that the form asks about an administrative process.
4. **AI is explained, not shown.** Slide 8 talks about BM25 and RRF. There is no moment where keyword search finds nothing and semantic search finds the answer, though held-out question P02 shows exactly that.
5. **The evidence slide reports development scores** on checks the author wrote. The held-out results are more convincing because they are harder to dismiss.
6. **Overclaims:** slide 4 ("Yes" for English → Chinese) and the slide 7 title.
7. **"Restricted stays restricted"** doesn't say that the prototype enforces it in the browser.
8. **Participant line:** "Team: [member names]".

**Demo sequence:** semantic search has to be on before recording. DEMO_PLAN already says so.

---

## 10. Scores, with justification

| Category | Score | Justification |
| --- | --- | --- |
| Product concept | **7** | A real, recognised problem; well differentiated from the LMS, the library and AI notebooks; sensible governance. Content supply and demand at DYU are unproven, and the most-wanted content (exams) is rightly excluded. |
| Competition alignment | **6** | Combining Administration and Campus Life is allowed and defensible. The administrative process is implemented but under-told, and there's no user evidence. |
| Innovation | **7** | Concept-first discovery, the atlas, governed contributions and quoted evidence together are distinctive for DYU. The individual techniques are standard. |
| AI implementation | **6** | One real model, integrated well (worker, integrity checks, consent, fallback). Weak cross-language, a fragile τ, word-overlap excerpts, and rule-based features labelled AI. |
| Search quality | **6** | Hybrid 72% in the top three on new questions, 0 false answers. Keyword 44%. English → Chinese 2 of 7. Noisy tails. |
| Software architecture | **7** | One shared core, a data pipeline, static deployment, reproducible evaluation. Browser-only permissions; everything loaded on the client. |
| Code quality | **6** | Strict TypeScript, small codebase. Dense JSX, inline styles, no linter, no error boundary, thin unit tests. |
| UI/UX | **6** | Clear, trustworthy search flow. The first-visit path leads to weak results, the phone landing page is broken, results are crowded, and some labels confuse. |
| Visual design | **7** | Consistent, calm and professional; restrained green; good type pairing. Somewhat generic; badge-heavy. |
| Data quality | **4** | Exemplary licensing and labels, but tiny, short, 61% Engineering, 4 of 7 colleges empty, and unreviewed. |
| Technical reliability | **6** | Fallbacks, integrity checks and CI tests are good. The tests missed the phone bug; no error boundary; τ is on a knife edge; real devices untested. |
| Presentation quality | **6** | Professional and honest. English-first, dense, administration late, overclaims, no visible "AI moment", placeholder participant line. |
| **Overall competition readiness** | **5** | Credibility and first-impression issues that a judge can find in minutes. All are cheap to fix; about 7 after the P0 items. |

---

## 11. Earlier claims: status

| Claim | Source | Status |
| --- | --- | --- |
| "92 page views … no overflow" and "390 × 844 without horizontal overflow" | FINAL_QA_REPORT.md §2; `eval/browser-test.md` | **Refuted for Home:** the measurement cannot detect overflow under mobile emulation |
| Keyword 110 / 124, Chrome hybrid 116 / 124, 0 leaks | `eval/`; `npm test` | Re-verified (`npm test`, 12 Dec) |
| Node hybrid 117 / 124 | `eval/results-hybrid.md` | Valid as reported, but made with batched vectors (§5.2) |
| 135 MB download, about 1.1 GB memory, cold load in about 10 s | `eval/browser-test.md` | Reported; not re-run |
| Contribute → review → searchable in both modes | `eval/e2e-contribute*.json` | Reported (12 Dec); not re-run |
| About lists real versus simulated accurately | About page | Partly: the About page itself is right; the labels elsewhere contradict it |
| TronClass and Uedu capabilities | Phase 1 report | Not verifiable here |
| Course names are official | Atlas sources | Not re-verified |
| OpenStax licences | LICENSES.md | Verified 12 Dec |

---

## 12. Unresolved questions

1. Where is the participant update (on your computer, not yet pushed?), and which deck is the final one?
2. Should the student ID appear anywhere public?
3. Will the judging panel expect Chinese slides and narration, English, or both?
4. Is it likely that judges open the site on phones?
5. Should semantic search load automatically for a better first impression, or stay behind consent (D-71, privacy)? The roadmap keeps consent.
6. Do you want the evidence slide to report the held-out results instead of the development scores?
7. Which search changes, if any, are worth re-validating before 18 Dec?
8. Will the final ZIP fit in 9.5 MB once the video exists? Source 2.3 MB + PDF 1.46 MB leaves at most about 5.7 MB for the video.

---

## Appendix A. Held-out questions and results

Written before running. Expected answers come from the corpus topic map. "Top 3" lists what the interface would show; ✓ means an expected resource is in the top three. For off-topic questions (expected: none), the correct outcome is no answer. Similarity is the highest cosine between the question and any passage. Runner and raw results: `audit/` in the working folder (not in the repository).

| ID | Question | Expected (any of) | Keyword + concept: top 3 | Hybrid: top 3 | Best similarity |
| --- | --- | --- | --- | --- | --- |
| P01 | 為什麼加了雜質，半導體就比較會導電？ | R06, R07, R21, R17, R36 | R06, R09, R02 ✓ | R06, R02, R01 ✓ | 0.887 |
| P02 | 電晶體開關的門檻電壓要怎麼算？ | R01, R03, R04, R22, R13 | — ✗ | R13, R04, R15 ✓ | 0.883 |
| P03 | 晶片上的電路圖案是怎麼做出來的？ | R20 | — ✗ | R20, R13, R15 ✓ | 0.867 |
| P04 | 鍍膜機台要怎麼抽真空、怎麼找漏氣？ | R12, R09, R10 | R20, R09, R21 ✓ | R09, R20, R12 ✓ | 0.903 |
| P05 | 客戶先付錢、服務還沒提供，帳要怎麼記？ | R25, R26 | R24, R25, R23 ✓ | R23, R25, R24 ✓ | 0.884 |
| P06 | 資產等於負債加權益是什麼意思？ | R23, R26, R27 | — ✗ | R23, R24, R29 ✓ | 0.898 |
| P07 | 為什麼印出來的顏色跟螢幕上看到的不一樣？ | R30 | — ✗ | R30, R37, R31 ✓ | 0.897 |
| P08 | AI 畫圖是怎麼做到的？ | R32 | — ✗ | — ✗ | 0.877 |
| P09 | 怎麼用程式把很多筆交易資料整理成表格？ | R29 | — ✗ | R29, R28, R24 ✓ | 0.887 |
| P10 | 平均數會不會被極端值影響？ | R34 | R34, R29, R10 ✓ | R34, R29, R23 ✓ | 0.892 |
| P11 | 怎麼把一個訊號拆成不同頻率的成分？ | R18, R19, R31 | R19, R18, R30 ✓ | R19, R18, R37 ✓ | 0.859 |
| P12 | 做 App 介面的時候要檢查哪些好不好用的問題？ | R33 | — ✗ | R33, R10, R29 ✓ | 0.872 |
| P13 | 公司要怎麼避免員工自己核准自己的付款？ | R28 | — ✗ | R28, R25, R12 ✓ | 0.864 |
| E01 | why does adding impurities make silicon conduct better | R06, R07, R21, R17, R36 | — ✗ | — ✗ | 0.808 |
| E02 | how are circuit patterns transferred onto a wafer | R20, R21 | — ✗ | — ✗ | 0.800 |
| E03 | sputtering vs evaporation for thin films | R09, R10, R21 | R09, R21, R20 ✓ | R21, R09, R10 ✓ | 0.809 |
| E04 | what does assets = liabilities + equity mean | R23, R26, R27 | R23, R26, R27 ✓ | R26, R23, R27 ✓ | 0.891 |
| E05 | my photo looks flat and washed out, how do I boost the contrast | R37, R31 | — ✗ | — ✗ | 0.796 |
| E06 | mean or median for skewed salary data | R34 | — ✗ | — ✗ | 0.801 |
| E07 | how to find a leak in a vacuum chamber | R12 | R21 ✗ | R21 ✗ | 0.821 |
| K01 | histgram equalisation | R37, R31 | — ✗ | — ✗ | 0.786 |
| K02 | mosfet vth | R01, R03, R04, R22, R13 | R13, R03, R16 ✓ | R03, R04, R16 ✓ | 0.824 |
| K03 | CMYK | R30 | R30, R37, R31 ✓ | R30, R37, R31 ✓ | 0.842 |
| K04 | pandas | R29 | R29 ✓ | R29 ✓ | 0.809 |
| K05 | 借方 貸方 | R23, R24 | R23, R29, R26 ✓ | R23, R29, R24 ✓ | 0.899 |
| N01 | 宿舍網路要怎麼申請？ | none (off-topic) | — no answer ✓ | — no answer ✓ | 0.837 |
| N02 | 圖書館週末幾點關門？ | none (off-topic) | — no answer ✓ | — no answer ✓ | 0.843 |
| N03 | 怎麼申請清寒獎學金？ | none (off-topic) | — no answer ✓ | — no answer ✓ | 0.838 |
| N04 | 學校附近有什麼好吃的餐廳？ | none (off-topic) | — no answer ✓ | — no answer ✓ | 0.820 |
| N05 | how do I register for courses next semester | none (off-topic) | — no answer ✓ | — no answer ✓ | 0.804 |
| N06 | 期中考時間什麼時候公布？ | none (off-topic) | — no answer ✓ | — no answer ✓ | 0.845 |
| N07 | 微積分的極限要怎麼算？ | none (off-topic) | — no answer ✓ | — no answer ✓ | 0.859 |
| N08 | 供給與需求曲線是什麼？ | none (off-topic) | — no answer ✓ | — no answer ✓ | 0.842 |
| N09 | 日文五十音怎麼背比較快？ | none (off-topic) | — no answer ✓ | — no answer ✓ | 0.843 |
| N10 | how does photosynthesis work | none (off-topic) | — no answer ✓ | — no answer ✓ | 0.836 |
| N11 | 機器學習的過擬合是什麼？ | none (off-topic) | — no answer ✓ | — no answer ✓ | 0.836 |
| B01 | Python 的 for 迴圈怎麼寫？ | none (off-topic) | R29 wrongly answered | R29 wrongly answered | 0.853 |

## Appendix B. Commands and artefacts

- **Search:** `npm test` (7 / 7); the held-out runner (`audit/scripts/.audit-heldout.mjs`, shipped core and vectors, pinned model); a trace script for P08, E02 and E05.
- **Browser:** first visit at three sizes plus axe-core 4.x and a keyboard check (`audit/firstvisit.mjs`); the overflow measurement (`audit/overflow.mjs`).
- **Code:** `npx tsc --noEmit` (passes), `npm audit`, gzip sizes of `dist/assets`, grep-based metrics (inline styles, long lines, unsafe HTML).
- **Live site:** About page checked in Chrome on 12 Dec. Earlier live checks of the hybrid demos ran on cf1ad3c.
