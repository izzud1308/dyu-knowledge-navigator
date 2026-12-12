# Demonstration Strategy: selection, dataset audit and search validation

Status: Phase 4 revision · Date: 2026-12-11

**Decision record:** D-57 to D-70 in PROJECT_STATE.md.

**Evidence:**
- Text, harness and test outputs: `content/`, `harness/`, `eval/` in the Phase 4 pack.
- Each claim below cites a run: `eval/results-final.md` (keyword + concept mode, 74 queries), `eval/results-hybrid.md` (hybrid mode, §7.4), and the `-approved` runs after R38 and R35 are approved.

---

## 1. Decision in one paragraph

The primary demonstration follows **陳同學（虛構）**, a second-year student in 會計與資訊管理學系. For her 人工智慧與Python project she needs to fix photos that are too dark.

She types an everyday question: 「照片太暗、對比度很低，怎麼讓細節變清楚？」. She doesn't need to know the term "histogram equalization", the course, the lecturer or a file name.

Navigator finds:
- slides from **數位影像處理** (College of Design and Arts),
- a student's note from the same course, and
- **色彩學** slides on adjusting brightness without changing colour.

The excerpts quote the sentence that names the technique: 「整張照片太暗、對比度低：先試直方圖等化。」.

The Concept Atlas then shows why the topic crosses colleges:
- 直方圖等化 needs the **histogram and cumulative relative frequency** taught in her own department's **統計學(一)** (College of Management).
- For colour photos it needs **色彩模型** from 色彩學.
- The related technique, frequency filtering, builds on **工程數學**'s Fourier analysis (College of Engineering).

She then shares her own note, a reviewer approves it, and the next student who asks the same question finds it.

**Second review (11 Dec, §9):** the primary scenario was re-tested against a plain everyday accounting scenario and other candidates. It stays the primary demonstration. The presentation now shows one deep dive plus three short demonstrations from other disciplines:
- **Business:** 陳同學 asks how to record this month's electricity bill, in everyday words; a student's worked example comes first (hybrid mode, §9.7).
- **Engineering:** Linh asks an English question about chip-coating methods and gets Chinese course slides.
- **Design:** a signed-out visitor asks a Chinese question about AI interfaces and gets an English checklist.

The semiconductor material stays as homepage examples and regression tests.

---

## 2. Dataset audit

### 2.1 What existed before this revision
| Item | State on 11 Dec, before this revision |
| --- | --- |
| Resource catalog | 36 records specified in DEMO_DATA_SPEC.md §6, with titles, courses, semesters, licences and planned contents |
| Resource text | **None written.** Only five passages had been fixed for the Phase 4 mockups (R01 slide 9, R03 p.3, R22 p.1, R09 slide 4, R10 p.1). Content authoring was scheduled for 11–13 Dec. |
| Concepts and edges | 37 concepts and 33 curated edges, as a table in the spec |
| Search code | **None.** No engine existed to test against. |

### 2.2 Distribution by discipline (32 text resources in the Phase 3 catalog)

| College | Resources | Share | Concepts | Curated chains |
| --- | --- | --- | --- | --- |
| Engineering (EE, Semiconductor) | 21 (R01–R15, R18–R22, R35) | 66% | 22 of 37 | 6-step device chain; deposition hierarchy |
| Management (Accounting and Information Management) | 7 (R23–R26, R28, R29, R34) | 22% | 9 | 5-step accounting chain |
| Design and Arts (MDC, AI Innovation Design) | 4 (R30–R33) | 12% | 6 | 2 edges |

The skew toward engineering confirms the concern. The current demo (MOSFET threshold voltage) sat entirely inside the College of Engineering.

### 2.3 What this revision added
All additions are labelled synthetic or original, and every one is listed in DEMO_DATA_SPEC.md.

**Resource text for the whole catalog** (`content/resources/`, 36 files):
- 32 text resources, written to the authoring guidelines.
- 4 link-only or metadata records.
- Every file carries an `authoring_note`: drafted with AI assistance on 11 Dec; human technical review needed.
- Numbers and formulas were checked by running them:
  - the threshold-voltage example,
  - the equalization tables,
  - the OpenCV behaviour described in R38.

**Open-licensed excerpts not authored:** R05 (MIT OCW), R08 and R11 (Wikipedia).
- Their text must be copied verbatim from the source at assembly.
- The test environment can't fetch them.
- They are absent from every run below. This affects Q01, Q02 and Q04 only as missing lower-grade results.

**Smallest additions for the new demo:**

| Addition | Why it is needed | Label |
| --- | --- | --- |
| R37 數位影像處理｜影像增強：直方圖與直方圖等化 (12 slides, 114-2) | Only one resource (R31) covered the technique; one search result is not a demonstration | Synthetic demo content |
| Figure for R37 slide 8: an author-made night scene, before and after equalization, with histograms | Makes the result visible to non-specialists. Computed with OpenCV `equalizeHist` on a synthetic image; nothing is drawn by hand. | Original, CC BY 4.0 |
| R38 contribution sample 用 Python 讓太暗的照片變清楚 (3 pages; PDF in `content/samples/`) | Closes the story: the student who found the knowledge shares her own note | Original (fictional student) |
| Concepts K-HIST 直方圖 and K-ENHANCE 影像增強 | K-HIST is the bridge between Statistics and Image Processing. K-ENHANCE is the everyday entry point (對比度, contrast). | Curated by the author |
| 4 curated edges: K-HIST part_of K-DESCSTAT; K-HIST → K-HISTEQ; K-HISTEQ part_of K-ENHANCE; K-FREQFILT part_of K-ENHANCE | Textbook-standard relations | Curated |
| Provenance value `bibliographic` for textbook records (R16, R17) | The Phase 3 catalog used "metadata", which is not in the schema's enum | Schema fix |

### 2.4 Resources that carry the primary demo
| Resource | Unit used | College | Semester | Role in the demo |
| --- | --- | --- | --- | --- |
| R37 數位影像處理 slides | slides 2, 3, 5, 6, 8, 9 | Design and Arts | 114-2 | Top result; viewer (slide 8 figure); formula and the "cumulative relative frequency" link (slide 5) |
| R31 數位影像處理 student note | pages 1, 4 | Design and Arts | 115-1 | Second result; the excerpt that names the technique (p.4) |
| R30 色彩學 slides | slide 6 | Design and Arts | 114-2 | Third result; why colour photos equalize only the V channel |
| R34 統計學(一) slides | slides 4, 5, 6 | Management | 114-1 | Atlas prerequisite: histogram, cumulative relative frequency |
| R29 人工智慧與Python slides | slide 8 | Management | 115-1 | Atlas follow-up: histograms in pandas |
| R18 工程數學 slides | slide 10 | Engineering | 114-1 | Atlas: Fourier analysis → frequency filtering |
| R38 contribution (after approval) | pages 1–3 | Management (course 人工智慧與Python) | 115-1 | Contribution, review, and the next student's search |

---

## 3. Candidates considered

Each candidate was scored 1 (weak) to 3 (strong) against the eight criteria of the brief:

1. understandable,
2. real discovery,
3. works with available resources,
4. across courses, semesters and disciplines,
5. rich material,
6. visual,
7. verifiable,
8. no misleading claims.

The test queries were fixed **before** any text was written (harness/queries.json, `C-*`).

| Candidate | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | Total | Test evidence (keyword + concept mode) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **A. Photo too dark → histogram equalization** (Design, Management, Engineering) | 3 | 3 | 2 | 3 | 2 | 3 | 3 | 3 | **22** | C-IMG2 passes; top 3: R37, R31, R30; 3 verbatim excerpts. Without the word 對比度 (C-IMG1) the evidence gate fails in keyword mode. |
| B. MOSFET threshold voltage (current demo) | 1 | 2 | 3 | 1 | 3 | 1 | 3 | 3 | 17 | Q05 passes (R03, R04, R01). A plain-language version, 電晶體什麼時候會導通？ (C-SEMI1), fails the gate: it needs technical terms. |
| C. Accounting: adjusting entries | 2 | 2 | 3 | 1 | 2 | 1 | 3 | 3 | 17 | With the term (C-ACC2) it works. The plain-language version (C-ACC1) puts the target R25 at rank 6. |
| D. Fourier analysis across courses | 1 | 2 | 2 | 3 | 2 | 2 | 3 | 3 | 18 | Q10 passes; the topic intimidates non-specialists. |
| E. Statistics: "how do I see a distribution?" | 2 | 2 | 2 | 2 | 1 | 2 | 3 | 3 | 17 | C-DATA1 passes; R34 #1; thin material. |
| F. Generative AI basics | 3 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 13 | C-GENAI1 passes; a keyword search finds it directly, so it shows little discovery. |
| G. Thin-film deposition (multilingual) | 1 | 2 | 3 | 1 | 3 | 1 | 3 | 3 | 17 | C-ML1 and Q04 pass; best for the cross-language segment, not for the main story. |

**Why A wins:**
- It is the only candidate a judge from any college understands in three seconds.
- Its knowledge structure genuinely crosses three colleges.
- Its weakness, thin material, was fixed with one slide deck and one contribution sample.
- B and C stay as homepage examples and as regression tests.

**What A does not claim:**
- In keyword + concept mode, results 4 and 5 for the main query (R18 工程數學 via 細節; R34 統計學(一) via 清楚) are weak word matches.
- The video does not present them as discoveries.
- The cross-college story is carried by the Concept Atlas, whose relations are curated, and by the follow-up search 直方圖.

---

## 4. The primary scenario (S1), as tested

### Persona and query
- **Persona:** 陳同學（虛構）, P-CHEN · 會計與資訊管理學系 year 2. Her project course is 人工智慧與Python.
- **Query, typed exactly:** 「照片太暗、對比度很低，怎麼讓細節變清楚？」

### Understanding
- **Concept:** 影像增強 / Image enhancement, linked from 對比度.
- **Also searching:** 影像強化, 對比增強, 提高對比, 增加對比.

### Results (keyword + concept mode; 5 resources, 15 matching passages)
1. R37 · 投影片 3 / 12 「灰階影像與像素值」 · 數位影像處理 · 114-2 · 合成示範
2. R31 · 第 4 頁 / 4 「什麼時候用哪一種？」 · 數位影像處理 · 115-1 · 作者原創 (學生筆記：黃同學（虛構）)
3. R30 · 投影片 6 / 10 「只調亮度、不改變顏色」 · 色彩學 · 114-2 · 合成示範
4. R18 · 投影片 10 / 12 · 工程數學 (weak match)
5. R34 · 投影片 7 / 10 · 統計學(一) (weak match)

### Source excerpts (verbatim, 3 sentences, 2 sources)
- 「影像增強（image enhancement）就是把原本的灰階重新對應到新的灰階，讓細節更容易被看見。」 (R37 投影片 3)
- 「相鄰區域的亮度差太小，人眼就分辨不出細節，這種情況稱為對比度不足。」 (R37 投影片 2)
- 「整張照片太暗、對比度低：先試直方圖等化。」 (R31 第 4 頁)

### Viewer
- The top result opens at R37 slide 3.
- 9 of the 12 slides contain a query term, so the match bar reads 符合 1 / 9.
- The demo then moves to **slide 8** (符合 6 / 9): the before-and-after figure.
  - Before: every pixel lies between grey levels 14 and 69.
  - After: the pixels spread across 0–255.
  - The amplified sky noise is visible, which slide 10 then explains.

### Concept Atlas: 直方圖等化 (depth 2; every solid edge is curated)

| Slot | Concept | Taught in (college) | Edge |
| --- | --- | --- | --- |
| Above | 影像增強 | 數位影像處理 (Design) | 屬於 (part of) |
| Left, step 1 | 直方圖 | 統計學(一) (Management); 數位影像處理 | prerequisite |
| Left, step 1 | 色彩模型 | 色彩學, 數位影像處理 (Design) | prerequisite (for colour photos) |
| Left, step 2 | 敘述統計 | 統計學(一) (Management) | 直方圖 屬於 敘述統計 |
| Right | 頻域濾波 | 數位影像處理 (Design) | related |
| Right, step 2 | 傅立葉分析 | 工程數學 (Engineering) | prerequisite of 頻域濾波 |
| Below (dashed) | Python 資料處理 | 人工智慧與Python (Management) | AI-inferred, unconfirmed, **illustrative** until the build computes it |

The learning path runs: 1 直方圖 (統計學(一)) → 2 色彩模型 (色彩學) → 3 直方圖等化 (數位影像處理).

### Follow-up search 直方圖 (4 resources, 17 matching passages)
1. R37 投影片 5 (數位影像處理)
2. R34 投影片 4 (統計學(一))
3. R29 投影片 8 (人工智慧與Python)
4. R31 第 1 頁

Two colleges and three courses. The excerpts include 「從 0 一路加到 $k$，就是累積分布函數（CDF），也就是統計學裡的累積相對次數。」 (R37 投影片 5).

### Contribution (S5): R38
**Step 3 suggestions:** concepts matched by the dictionary, with real occurrence counts:

| Concept | Matches |
| --- | --- |
| 色彩模型 | 6 |
| 直方圖 | 3 |
| Python 資料處理 | 3 |
| 直方圖等化 | 2 |
| 敘述統計 | 2 |
| 影像增強 | 1 |

The student keeps 直方圖等化, 直方圖, Python 資料處理 and 色彩模型, and removes the other two.

**Course suggestion:** courses vote by shared concepts:

| Course | Shared concepts |
| --- | --- |
| 數位影像處理 | 4 |
| 統計學(一) | 2 |
| 人工智慧與Python | 1 |
| 色彩學 | 1 |

She chooses 人工智慧與Python, her own course, over the top suggestion. This shows that the human decides.

**Rest of the flow:**
- **Licence:** she chooses CC BY-NC 4.0 (nothing preselected).
- **Integrity scan:** no exam keywords found.
- **Similarity check:** the closest passages are R31 p.1 (0.24), R37 slide 1 (0.21) and R30 slide 6 (0.17), all marked 相關 (related). These are a TF-IDF placeholder computed by `harness/artdata.mjs`, labelled 示意 on the artboard. The build replaces them with embedding cosine.

**After approval:**
- `Python 直方圖等化 照片太暗` puts R38 first (Q23).
- The original question puts R38 second (6 resources).

### Review queue
- R38 (Management) and SUB-SEED-01 「期中考古題整理」 (Engineering, flagged for exam keywords).
- Two colleges and two risk levels.

### Coverage (coordinator)
- **Table 1:** data, image and statistics concepts across 統計學(一), 人工智慧與Python, 色彩學, 數位影像處理 and 工程數學 (three colleges).
- **Table 2:** semiconductor devices (kept).
- Counts are computed from the corpus (`eval/artdata.json`), not typed.
- Counts respect the coordinator's permissions, as UI_SPEC §12 requires: course-restricted R14 is not counted, so 電子學(一) appears under 尚無示範資源的課程 with a note. (The first extraction counted R14; that was a bug, fixed in this pass.)

---

## 5. Multilingual demonstration (S2)

**Linh (fictional), English interface:** "What is the difference between PVD and CVD?"

- **Understanding:** 化學氣相沉積 and 物理氣相沉積, matched from the English acronyms.
- **Results:**
  1. R09 投影片 9 「階梯覆蓋性」 (zh)
  2. R21 glossary 第 3 頁 (zh/en)
  3. R10 第 3 頁 (zh)

  All three listed results are Chinese course material (R09, R10) or the bilingual glossary (R21), for an English question.
  Before the listing rule (§7.3, final run), five more resources were listed that matched only through shared bigrams such as 物理 (半導體物理); they are no longer shown.
- **Excerpts (verbatim, both from R09):**
  - 「認識三類薄膜沉積（thin-film deposition）方法：…」 (投影片 1)
  - 「在高深寬比的溝槽中，ALD 覆蓋最均勻，CVD 次之；PVD 具方向性，側壁與底部較薄。」 (投影片 9)

Why this and not the photo topic in English:
- The English photo query also works (C-IMG4: R37, R31, R18, all Chinese, then R33 through the word "fix").
- But it would repeat the main topic.
- The semiconductor question keeps engineering visible, matches Linh's programme, and is the brief's own Q04 in a natural form.

**Limitation:**
- In keyword + concept mode, cross-language matching works only through the bilingual concept dictionary.
- English words that are not in the dictionary (for example "parameters" in Q07) do not reach Chinese text.
- This is exactly what the embedding model is for (§7).

---

## 6. Homepage examples and placeholder

| Interface | Example | Programme (college) | Kind of search | Top 3 (tested) |
| --- | --- | --- | --- | --- |
| zh | 照片太暗、對比度低 | 多媒體數位內容 (Design and Arts) | Describe a problem in your own words | R31 p4, R37 s2, R30 s6 |
| zh | 調整分錄 練習 | 會計與資訊管理 (Management) | Practice material from earlier semesters | R26 p5, R25 p1, R24 p3 |
| zh | MOSFET 臨界電壓推導 | 半導體 / 電機 (Engineering) | A derivation with mathematics | R03 p1, R01 s14, R04 p1 |
| zh | how do diffusion models work | AI 創新設計 (Design and Arts) | An English question, Chinese slides | R32 s6, then R16 (a textbook record that matches "diffusion" in its semiconductor sense) |
| en | how to fix a dark low-contrast photo | MDC | Plain language, cross-language | R37 s3, R31 p4, R18 s10 |
| en | adjusting entries practice | AIM | Practice | R26 p5, R24 p3, R25 p1 |
| en | MOSFET threshold voltage derivation | SEMI / EE | Derivation | R03 p1, R04 p1, R01 s14 |
| en | 生成式 AI 怎麼產生圖片？ | AIID | A Chinese question | R32 s6, R28 s9, R33 p1 |

**Placeholder:**
- zh: 「用自己的話問，或輸入概念、課程」
- en: "Ask in your own words, or type a concept or course"

It invites natural questions, which is what the demo proves.

---

## 7. Search validation

### 7.1 What was tested, and how
The harness (`harness/search.mjs`) implements the planned pipeline of AI_ARCHITECTURE.md §5–6. It runs the same steps the app will, on real text:
- NFKC normalization, then `Intl.Segmenter('zh-Hant')` words plus CJK bigrams.
- BM25 (k1 1.2, b 0.75) over title ×2, unit title ×2, body, captions and chunk concept aliases.
- Longest-match concept linking, rule-based intents, alias expansion at 0.6.
- Permission filtering before scoring.
- Boosts, diversity, the evidence gate and extractive excerpts.

It accepts **any query**: nothing is hard-coded. 74 queries cover:
- Q01–Q26 (brief, regression and demo queries; 28 entries with Q19a–c),
- 14 candidate queries written before the new content,
- 8 homepage examples,
- 12 development queries (4 positive; 8 negative, 4 of them Chinese, added before the hybrid run for τ calibration),
- 2 follow-ups,
- 10 final-check queries (`E-*`, §9), whose expected results were written from the source text before they were run.

### 7.2 Capabilities, separated by mechanism

| Capability | Mechanism | Result |
| --- | --- | --- |
| Exact keyword search | BM25 over passage text, not titles only | Works (e.g. 直方圖等化 → R37, R31; 真空腔體 漏氣檢測 → R12 first) |
| Multiple keywords | BM25, every term scored | Works (Q06, Q09, Q17 V_T body effect → R03, R04) |
| Natural-language question with a concept word | BM25 + concept linking + expansion | Works (main query; 生成式 AI 怎麼產生圖片？) |
| Natural-language question with no dictionary term | Embeddings (hybrid) | **Keyword mode fails the evidence gate** (C-IMG1, C-SEMI1, E-ACC1–3). **Hybrid passes** and ranks the right passage first for C-IMG1, E-ACC1, E-ACC2, E-ACC3 and E-UX1. C-SEMI1 passes the gate but lists band-structure slides, not the threshold-voltage answer (§7.4) |
| English → Chinese | Bilingual concept dictionary (keyword mode) | Works when the English words are in the dictionary (C-ML1, Q04, Q10, Q11, Q15, Q16, C-IMG4). Fails for other words (Q07 "parameters"). |
| Semantic retrieval | multilingual-e5-small (q8) embeddings + RRF, τ = 0.86 | **Tested** (§7.4): 117 / 124 checks; all 12 development queries behave as intended |
| English → Chinese by meaning | Embeddings alone | English **sentences** find the Chinese source first (6 of 6); short English **terms** prefer English or bilingual text (Q07 rank 17, Q15 rank 10). Hybrid recovers them through the concept dictionary (§7.4) |
| Content, not titles | Passage-level index | All results point to a page or slide; e.g. R31 p.4 is found by its body text |
| Excerpts and references | Mode A extractive | Verbatim sentences with exact slide or page (`harness/verify.mjs`: 111 of 111 verbatim across 74 queries in keyword mode, 105 of 105 in hybrid mode); shown only when evidence passes. English questions get excerpts only when the Chinese text shares a Latin term (Q25 through PVD and CVD); Q04, Q07, Q10, Q11 and C-IMG4 list the right resources with no excerpt panel |
| Negative queries | Evidence gate | All 10 negatives show insufficient evidence in both modes (Q20, Q21, D-N1–N8; D-N5–N8 are Chinese) |
| Permissions | Filter before scoring | R14 never scored for P-LIN or P-GUEST; a stub only for signed-in personas; zero leaks |
| Simulated | — | Sign-in, roles, LMS sharing and access requests are simulated (personas) |

### 7.3 Changes made between runs
All changes are general fixes, logged for transparency. Every run is kept in `eval/`.

**Run 1 → 2:**
- Removed 曝光 and "exposure" from 微影's aliases. They linked "under-exposed photo" to lithography.
- Function-word bigrams (怎麼, 要怎) no longer count.
- The gate and excerpts measure coverage over words, not bigrams.
- Hyphens match spaces in aliases (low-contrast).
- Link-only records no longer win through BM25's length normalization.
- A derivation intent adds 推導 / derivation at 0.6.
- Added contrast phrases to 影像增強: improve, increase or enhance contrast; 提高對比.
- R01 now names the MOSFET, as a real deck would.

**Run 2 → 3:**
- Dropped bigrams containing particles (的, 了…).
- Added "between" to the stopwords.
- Removed 亮度調整: its bigram 調整 matched accounting's 調整分錄.

**Run 3 → 4:**
- Added 次臨界 as an alias of 次臨界導通.

**Run 4 → 5:**
- Latin aliases accept plurals.

**Run 5 → 6:** re-run after content proofreading; no engine change, same checks.

**Run 6 → final:**
- Added Q24–Q26 (the demo queries, typed exactly as in the script).
- **Listing rule:** a resource is listed only if one of its passages can show why it matched: a linked query concept, a curated part of one (頻域濾波 is part of 影像增強), a query word at word level, or, in hybrid mode, similarity ≥ τ. Passages that ranked only through bigrams of expanded aliases (物理 from 物理氣相沉積 in 半導體物理) are no longer listed. No check changed (84 / 90); the lists got shorter (Q25: 8 → 3 resources).
- "Why it matched" shows query words, not index bigrams (讓細 and 比度 are gone).
- Result snippets start at a sentence and never cut a `$…$` formula.

**Final check (second review, §9):**
- Added the 10 `E-*` queries.
- **Data fix:** the link records R27 and R36 had the licensing sentence "OpenStax does not allow its books to be ingested into AI products" in their searchable description, so every question containing "AI" listed two unrelated textbooks. Rights and admin notes moved to a `record_note` field that is not indexed (also R16, R17). Only BM25 scores moved; no check and no screen changed.

### 7.4 Embedding-based semantic retrieval: tested 11 Dec

**Download:** five attempts between 11:54 and 12:40 (Bangkok) were refused by the workspace proxy for `us.aws.cdn.hf.co` (HTTP 403). At 17:27, after the host was allowed, the same requests succeeded:

| File | Request | Redirect | Final host | Status | Size | sha256 |
| --- | --- | --- | --- | --- | --- | --- |
| `tokenizer.json` | huggingface.co/…/resolve/761b726…/tokenizer.json | 302 | us.aws.cdn.hf.co (xet-bridge-us) | 206 for a 1-byte range test, then 200 | 17,082,730 bytes (matches `x-linked-size`) | `0b44a9d7…4c39`, matches `x-linked-etag` |
| `onnx/model_quantized.onnx` | huggingface.co/…/resolve/761b726…/onnx/model_quantized.onnx | 302 | us.aws.cdn.hf.co (xet-bridge-us) | 206, then 200 | 118,308,185 bytes | `f80102d3…c193`, matches |
| `config.json`, `tokenizer_config.json`, `special_tokens_map.json` | already cached (downloaded earlier from huggingface.co) | — | — | — | 658 / 443 / 167 bytes | valid JSON |

- **Usage requirements followed** (model card of intfloat/multilingual-e5-small): `query: ` and `passage: ` prefixes, mean pooling, L2 normalization, inputs truncated at 512 tokens (no passage comes close).
- **The model card also says** scores cluster between 0.7 and 1.0 and that only their relative order matters. That is why τ had to be calibrated, and why it is fragile (below).
- **Timing** (Node, 2 CPU cores, files on local disk): model load 1.5–2.7 s; 220 passages in 6–8 s; 3–4 ms per query. The browser (WASM) will be slower; not measured.
- **First-visit download in the browser:** ≈ 135 MB (118.3 MB model + 17.1 MB tokenizer), not the 118 MB the earlier docs said. Corrected everywhere.

**Calibration of τ (the similarity a result needs when no concept or query word supports it):**
- Development set: D-P1–D-P4 must pass; D-N1–D-N4 (English) and **D-N5–D-N8 (Chinese, added before the hybrid run)** must fail.
- The best similarity reached by a negative: 0.813 for English questions, **0.841** for Chinese ones (「護理計畫要怎麼寫？」). Chinese questions score ≈ 0.03–0.05 higher than English ones across the board.
- The lowest similarity among the everyday Chinese questions that should pass: 0.874 (C-IMG1; E-ACC3 0.879).
- **τ = 0.86** sits between them. 0.85 gives the same checks; 0.84 lets a Chinese negative through; 0.87 drops C-SEMI1. The margins are small (0.019 below, 0.014 above), so the build must re-run this calibration on the final corpus.

**Results (`eval/results-hybrid.md`, 74 queries; keyword mode `eval/results-final.md` for comparison):**

| | Keyword + concept | Hybrid (τ 0.86) |
| --- | --- | --- |
| Checks passed | 110 / 124 | **117 / 124** |
| Excerpts verbatim | 111 / 111 | 105 / 105 |
| Restricted-text leaks | 0 | 0 |
| After approval (Q22, Q23, Q24) | R35 #1, R38 #1, R38 #2 | R35 #1, R38 #1, **R38 #1** |

**Fixed by embeddings:** C-IMG1 「照片太暗，細節看不清楚，要怎麼調整？」 (R37, R31, R30); E-ACC1 (R24 第 2 頁, the exact worked example, first); E-ACC2 (R23 投影片 8 first, with the verbatim excerpt 「以現金購買設備 30,000 元：借 設備 30,000；貸 現金 30,000。」); E-ACC3 (R28 投影片 4 first); E-UX1 (R33 first); Q01's R22 enters the top 5.

**Still failing in hybrid mode:**

| Check | Hybrid result | Why |
| --- | --- | --- |
| Q01: R01 best passage slide 8–10 | Slide 14 | Unchanged |
| Q02: R06 and R07 in top 3 | Ranks 4 and 6 (keyword: 1 and 5) | **Regression:** the dense leg ranks the short textbook records (R36, R17) first for "materials related to semiconductor doping" |
| C-ACC1, E-ACC5 | R25 rank 5; R24 best passage page 1 | The keyword leg's expansion of 記帳 (分錄, 過帳) still pulls posting slides up. The dense leg alone puts the right passage first (R25 第 2 頁 at 0.903). Fusion weights are a build decision, not tuned here |
| E-ACC1: excerpt panel | Not shown | Excerpts are extractive and need word matches; the result card still shows the worked example |
| E-ACC4 (English everyday accounting) | Not listed | R24 ranks 2nd by meaning, but English similarities run lower and stay under τ |

**Not counted as fixed:** C-SEMI1 「電晶體什麼時候會導通？」 now passes its only check (the gate), but its results are band-structure slides (R02 投影片 2, R01 投影片 3), not the threshold-voltage answer.

**English → Chinese, measured directly** (rank of the Chinese target resource):

| Query | Embeddings alone | Keyword | Hybrid |
| --- | --- | --- | --- |
| Find Chinese-language resources about thin-film deposition (Q04) | 1 | 2 | 1 |
| What is the difference between PVD and CVD? (Q25) | 1 | 1 | 1 |
| how to fix a dark low-contrast photo (C-IMG4) | 1 | 1 | 1 |
| how to improve contrast in dark images (C-ML2) | 1 | 1 | 1 |
| Fourier transform exercises (Q10) | 1 | 1 | 1 |
| histogram equalization (Q11) | 3 (top: an English accounting guide) | 1 | 1 |
| adjusting entries practice (H-EN2) | 7 | 2 | 2 |
| lithography and etching (Q15) | 10 | 2 | 2 |
| sputtering parameters (Q07) | 17 | 3 | 3 |
| How do I record paying the electricity bill? (E-ACC4) | 2 | not listed | not listed |

**Conclusion:** multilingual semantic retrieval works for English questions written as sentences. For short English technical terms the model prefers English or bilingual text, and the bilingual concept dictionary is what finds the Chinese source. Hybrid mode is better than either alone, which supports the planned design.

### 7.5 Regression results (keyword + concept mode, final run: 110 / 124 checks; hybrid: §7.4)
**Passing:**
- Q01–Q04 Success@3.
- Q19 a/b/c permissions.
- Q20–Q21 and D-N1–D-N8 negatives.
- Q18 filters.
- Q22 and Q23 after approval (R35 #1 and R38 #1; `results-final-approved.md`).
- Q24–Q26, the three demo queries (all checks).
- E-DATA1, E-UX2, E-UX3 and E-STAT1, the supporting and reserve demonstrations (all checks).

**Failing, explained:**

| Check | Result | Reason |
| --- | --- | --- |
| Q01: R01's best passage should be slide 8–10 | Slide 14 | Lexically, the summary slide names MOSFET and V_T; embeddings expected to fix |
| Q01: R22 in top 5 | Rank 6 | Stricter than the evaluation plan, which needs Success@3 only |
| Q02: R07 in top 3 | Rank 5 | Glossary and textbook records rank above it; Success@3 still met by R06 |
| C-IMG1 gate | Fails | Plain question without a dictionary word: needs embeddings |
| C-ACC1: R25 in top 3 | Rank 6 | Plain-language accounting needs embeddings |
| C-SEMI1 gate | Fails | Plain-language semiconductor question needs embeddings |
| E-ACC1, E-ACC2, E-ACC3 gate (plus E-ACC1: R23 in top 5, excerpts) | Fail | Everyday accounting questions without accounting words. The right passage ranks first in all three, but nothing in the question links to a concept and word coverage stays under 0.5 (§9.2) |
| E-ACC4: R24 in top 5 | Not listed | English everyday question; no shared word with the Chinese note |
| E-ACC5: R24 in top 3 | Rank 4 | With the everyday word 記帳 the gate passes, but expansion to 分錄 / 過帳 ranks general posting slides above the worked example |
| E-UX1 gate | Fails | 「好不好用」 is not in the dictionary; the rephrasing with 易用性 (E-UX2) passes |

### 7.6 Document formats (tested in `formattest/`)
| Format | Status | Evidence |
| --- | --- | --- |
| Markdown / text with slide and page markers | **Works**: parsed, chunked, indexed, searched | 33 authored resources (220 passages) and 3 submissions, all runs |
| Born-digital PDF (uploads) | **Works with a fix.** pdf.js returns one unit per page, but 11 common characters came out as Kangxi-radical look-alikes (⽤ for 用, ⽚ for 片) and 〈 as U+2329. Normalizing (NFC + NFKC on radical blocks) recovers the text; 9 of 11 sentences then match verbatim, and the 2 misses come from code formatting. | `formattest/extract.mjs` on R38.pdf |
| Math typeset inside a PDF | **Does not survive extraction.** In `content/samples/R35.pdf` (KaTeX output printed by Chrome) pdf.js returns the Chinese prose intact and in order, but each formula comes out of order and in pieces, e.g. 「S = ln 10 1 +q kT ( Cox Cd )」 for $S = \frac{kT}{q}\ln 10(1 + C_d/C_{ox})$, placed after the sentence it belongs to. Formulas in uploaded PDFs are therefore not searchable as math and must not be quoted. Markdown and text uploads keep `$…$`. | `formattest/check_r35.mjs` on `content/samples/R35.pdf` |
| Scanned PDF | **Not supported** (no OCR); the wizard shows an error | Spec |
| PPTX | **Not in the MVP.** Prototype works: JSZip + slide XML gives slide-numbered titles, text and speaker notes. Tables, grouped shapes, SmartArt, equations and text in images need more work. | R37-sample.pptx, 4 slides |
| PPT (binary) | **Not supported.** Convert to PPTX or PDF first | — |
| DOCX | **Not in the MVP.** Prototype works: heading-based sections. DOCX has no fixed pages, so references would be sections. | R31-sample.docx, 4 sections |
| Images, charts, handwriting | Not indexed (captions only) | — |
| Commercial textbooks | Bibliographic record + library link only, by policy | R16, R17 |
| OER that forbids AI ingestion | Link record only | R27, R36 |

---

### 7.7 Browser validation (11 Dec): the app's worker in Chrome

**What ran:** the production build (`npm run build`, served by `vite preview`) in headless Chrome 158 on the 2-CPU build machine, driven by `scripts/browser-test.mjs`. The page runs `src/search/core.mjs`, the same file the harness runs (the split reproduced `results-final`, `results-hybrid` and `results-hybrid-approved` exactly). Reports: `eval/browser-test.md`, `eval/browser-calibration.md`, `eval/results-browser-hybrid.md`.

**Findings that changed the build:**
- **Vectors depend on their batch.** The q8 model quantizes activations over the whole batch, so a passage embedded with 15 others differs from the same passage embedded alone (cosine 0.995–0.998). The browser embeds one query at a time, so `npm run data:embed` now embeds one passage at a time too.
- **Browser and Node differ slightly.** Query vectors from the worker (WebAssembly) and from Node, both one per call: mean cosine 0.99985, lowest 0.998. τ was therefore recalibrated on the browser's own query vectors.
- **τ stays 0.86.** On browser vectors the 8 negatives top out at 0.837 (D-N6), and the everyday questions that need meaning start at 0.863 (C-SEMI1), then 0.869 (C-IMG1). Every τ from 0.845 to 0.86 passes the same 116 checks. 0.85 was rejected because τ also decides what is listed on similarity alone: it adds R20 投影片 5 (lithography overlay, similarity 0.854) to the main demo query. At 0.86 the main demo list is the Node-tested one. Margins: 0.023 below, 0.003 above C-SEMI1 (whose results do not answer the question anyway; §7.4), 0.009 above C-IMG1.
- **Memory.** The renderer (page and worker) grows from about 0.3 GB to about 1.1 GB once the model is loaded, from the network or from the cache. The tokenizer alone takes about 170 MB of JavaScript heap (Node measurement). Phones that report under 4 GB of memory, or ask to save data, therefore start in keyword + concept mode; Settings turns the model on.

**Results with τ = 0.86 on browser-made query vectors:**

| Check | Result |
| --- | --- |
| Harness, 74 queries | 116 / 124 checks; 104 / 104 excerpts verbatim; 0 leaks. Differs from Node hybrid (117) in one check: Q17 「V_T body effect」 R03 ranks 4th, not 3rd |
| After approval (Q22–Q24) | R35 and R38 first, as in Node; 10 / 10 excerpts verbatim; 0 leaks |
| Main demo query in the app | 投影片 3 first while the model loads; one re-rank to R37 投影片 2, R31 第 4 頁, R30 投影片 6, R34 投影片 7, R18 投影片 10 |
| First visit | Keyword results about 1 s after navigation; 135.4 MB downloaded and checked; model ready and the list re-ranked about 13 s after navigation on this machine and link |
| Second visit | Model from the cache, no request to Hugging Face, re-ranked about 4.6 s after reload |
| Query embedding | 66 queries: median 30 ms, slowest 120 ms |
| Failures | Host blocked → 「關鍵字＋概念（語意模型無法載入）」 and About row 1 「未啟用」; a wrong file → refused before caching; switch on → 「關鍵字＋概念（已關閉語意模型）」 and no download |
| Phone layout (emulated 390 × 844) | No horizontal overflow; bottom tab bar; stacked rows |

**Deployed site (11 Dec, 23:00, GitHub Pages, the author's Chrome 158, 8 cores):** after consent (D-71) the 135 MB model downloaded and was checked in 14 s and was ready in 21 s; the main query gave the same list and excerpts as above; the whole contribution demo ran through the interface (sample PDF → suggestions → license → submit → reviewer checklist → approve) and the new note was then first for Q23 and for the main query in hybrid mode, with no console errors. `scripts/route-check.mjs` visits all 23 routes in both languages at 1280 × 720 and 390 × 844 with no untranslated key, overflow or page error.

**Still pending:** real phones (iPhone Safari and a mid-range Android, especially memory), Safari and Firefox on desktop, and a slow network.

## 8. Remaining limitations
1. **Semantic retrieval is tested in Node, not yet in the browser** (§7.4). Browser speed, caching and the ≈ 135 MB first download need checking in the build. Without the model, plain-language questions without a dictionary word fail in keyword mode.
1a. **τ is fragile:** 0.019 above the nearest Chinese negative and 0.014 below the weakest everyday positive, and English questions score lower than Chinese ones. Re-calibrate on the final corpus; one τ per query language is worth testing.
1b. **Hybrid regressions:** Q02 (short textbook records outrank slides) and the 記帳 expansion (C-ACC1, E-ACC5).
2. **Weak word matches:** results 4–5 of the main query are weak in keyword mode. Check them again in hybrid mode before recording.
3. **Open-licensed excerpts:** R05, R08 and R11 need verbatim text at assembly.
4. **Human review:** all authored text needs a technical check by the author (accounting, device physics, image processing).
5. **Illustrative AI numbers on the artboards** are labelled 示意 (relation scores and similarity) until the build computes them.
6. **PPTX and DOCX** are recommendations, not MVP features.
7. **English questions and excerpts:** in keyword + concept mode an English question gets source excerpts only when the Chinese passage shares a Latin term (Q25 does, through PVD and CVD). Q04, Q07, Q10, Q11 and C-IMG4 list the right Chinese resources but show no excerpt panel. Embeddings do not change this (excerpts are extractive); the build may add the glossary terms to the excerpt scoring.
8. **Lexical ambiguity:** the homepage example "how do diffusion models work" lists R16, a semiconductor textbook record, second, because it contains "diffusion" in the dopant sense. It is honest keyword behaviour; check it again in hybrid mode before recording.
9. **AI-inferred concept edge on the atlas** (直方圖等化 – Python 資料處理) is illustrative: no passage mentions both before R38 is approved, and `relate.ts` has not run. The card says so instead of showing a score.
10. **Supporting demonstrations in keyword mode:** E-DATA1 lists a vacuum-system lab (R12) third, matched only by the word 找出. E-UX3's best R33 passage is page 3 (how to use the checklist), not page 2 (the checklist itself). Recheck both in hybrid mode before recording.
11. **Disciplines without data:** the dataset covers three of DYU's seven colleges (Engineering, Management, Design and Arts). Tourism, languages, social sciences and the humanities have no resources, so the presentation does not show them (§9.5).

---

## 9. Final demonstration structure (second review, 11 Dec)

The question: is the "photo too dark" scenario really the strongest primary demonstration, or would a simpler everyday scenario, such as recording an ordinary business payment, serve judges from every background better? The earlier audit, scoring and test results were reused. Only the comparisons below were added.

### 9.1 How the new candidates were tested
- The accounting resources were read in full: R23 (初級會計(一) slides), R24 (student note), R25 (adjusting-entry exercises), R26 (English study guide), R28 (會計資訊系統 slides). R24 page 2 has an exact everyday example: 「支付本月水電費 3,500 元：借 水電費 3,500；貸 現金 3,500。」. R28 slide 4 describes checking documents before paying a supplier.
- Questions were written the way a student without accounting vocabulary would ask. Their expected answers were written from the source text **before** running them (`harness/queries.json`, `E-*`).
- All runs: `eval/results-final.md` (keyword + concept mode). Semantic mode could not be tested (§7.4).

### 9.2 Results of the new questions

| ID | Question (persona) | Top result | Evidence gate | Verdict |
| --- | --- | --- | --- | --- |
| E-ACC1 | 公司付了這個月的水電費，帳要怎麼記？ (陳同學) | R24 第 2 頁, the exact worked example | **Fails** | Right passage, but the screen would say 「沒有足夠的來源」 |
| E-ACC2 | 用現金買了一台設備，帳要記在哪一邊？ | R23 投影片 8 (「以現金購買設備 30,000 元」) | **Fails** | Same pattern |
| E-ACC3 | 跟廠商買東西，付款前要先核對哪些單據？ | R28 投影片 4 (支出循環) | **Fails** | Same pattern |
| E-ACC4 | How do I record paying the electricity bill? (Linh) | R26 page 1 | Fails | R24 not found |
| E-ACC5 | 付水電費要怎麼記帳？ (with the everyday word 記帳) | R23 投影片 10 (過帳) | Passes | The worked example drops to 4th; excerpts quote posting, not the payment |
| E-STAT1 | 薪水的平均數比中位數高很多，代表什麼？ | R34 投影片 2; excerpts from R34 投影片 2 and 7, R29 投影片 7 | Passes | Clear, quoted answer |
| E-DATA1 | 怎麼找出帳上金額異常的交易？ | R29 投影片 9 (人工智慧與Python) | Passes | Answer found in a different course; no excerpt panel |
| E-UX1 | 怎麼判斷一個 AI 介面好不好用？ | R33 page 1 | Fails | 「好不好用」 is not a dictionary word |
| E-UX2/3 | AI 介面的易用性要注意什麼？ (陳同學 / 訪客) | R33 page 3, English, "Matched across languages" | Passes | Chinese question, English source |

**What this shows:** the accounting material is good. The right passage ranked first for every everyday phrasing. But in the tested mode, an everyday accounting question cannot pass the evidence gate without accounting words, and adding the one everyday word that links a concept (記帳) pulls general posting slides ahead of the answer. Embeddings may fix this; that is unverified.

### 9.3 Comparison (0–3 per criterion)

Criteria: 1 understandable to anyone; 2 familiar to judges; 3 resources from the original catalog, not added for the demo; 4 real discovery; 5 a plain-language question passes in the tested mode; 6 relevant, verifiable passages on screen; 7 crosses courses and colleges; 8 visual payoff.

| Candidate | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | Total | Deciding evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **A. Photo too dark → histogram equalization** | 3 | 3 | 2 | 3 | 3 | 3 | 3 | 3 | **23** | Q24 passes every check, 3 verbatim excerpts; Atlas spans 3 colleges; before-and-after figure. Material partly added in this revision (R37, R38) |
| C2. Everyday accounting (paying a bill) | 3 | 3 | 3 | 2 | 1 | 1 | 2 | 1 | 16 | E-ACC1–3 rank the answer first but fail the gate; E-ACC5 passes but buries the answer. One college; no visual |
| E. Statistics in plain words (salaries) | 3 | 3 | 3 | 2 | 3 | 3 | 2 | 1 | 20 | E-STAT1 passes with quoted answers from two courses; one college |
| D. Accounting data (unusual transactions) | 2 | 2 | 3 | 3 | 3 | 2 | 2 | 1 | 18 | E-DATA1 passes; the answer is in a programming course; no excerpt panel |
| F. Design: AI interface usability | 3 | 2 | 3 | 2 | 2 | 2 | 1 | 1 | 16 | Works only with 易用性; one relevant resource |
| B. MOSFET threshold voltage | 1 | 1 | 3 | 2 | 1 | 3 | 2 | 1 | 14 | Works with technical terms only (Q05 vs C-SEMI1) |

**Did the 66% engineering share influence the first choice?** Partly, in two ways. The first candidate list was drawn from topics that had material, and most material was engineering. And accounting was judged on a specialist query (adjusting entries), while the image scenario's thin material was strengthened with new slides and a note. This review removed both biases: accounting was tested on its catalog material with everyday questions, and A loses a point for its added material. The result no longer depends on data volume. A still wins on criteria 5, 7 and 8, which are measured behaviour, not counts of files.

### 9.4 Decision
- **Primary stays A**, 陳同學 and the dark photo. It is the only candidate whose everyday question passes every check in the tested mode, whose answer crosses three colleges, and whose result is visible at a glance. The persona is a business student, so the deep dive already shows a non-engineering student finding design and engineering knowledge.
- **Accounting is not the primary**, because demonstrating it honestly today would mean either showing 「沒有足夠的來源」 or typing accounting terms. E-ACC1 is on the hybrid test list (handoff rule 8b). If it passes there, it is a good live-demo question, not a reason to rebuild the video.
- **No screen changes.** The reference screens already show A.

### 9.5 Supporting demonstrations (in the video)

Each shows a different discipline and a different capability. Every resource comes from the Phase 3 catalog; none was added for the demonstration (unlike R37 and R38).

| # | Discipline (college) | Persona | Query | What appears (`eval/artdata.json` → `supporting`) | Capability shown |
| --- | --- | --- | --- | --- | --- |
| 1 | Business: accounting (Management) | 陳同學 | 公司付了這個月的水電費，帳要怎麼記？ | **Hybrid mode** (`eval/results-hybrid.md`): #1 R24 第 2 頁 (student note, 113-1): 「支付本月水電費 3,500 元：借 水電費 3,500；貸 現金 3,500。」; then R25 第 4 頁 (初級會計(二), 113-2) and R23 投影片 8 (初級會計(一), 114-1). No excerpt panel. **Fallback if the model is not ready:** 怎麼找出帳上金額異常的交易？ (keyword and hybrid: #1 人工智慧與Python 投影片 9) | Searching by meaning, with no accounting words; across two courses and three semesters |
| 2 | Engineering: thin films (Engineering) | Linh, English interface | What is the difference between PVD and CVD? | R09 投影片 9, R21 (bilingual glossary), R10 第 3 頁; two verbatim Chinese excerpts from R09; English key-terms table (§5) | Cross-language, English → Chinese, through the bilingual concept list |
| 3 | Design: AI interfaces (Design and Arts) | 訪客, not signed in | AI 介面的易用性要注意什麼？ | #1 R33 (English checklist, AI 創新設計, original), "Matched across languages"; then R32 投影片 8, R30 投影片 7. 3 resources, 7 passages. No excerpt panel | Cross-language, Chinese → English; public material without signing in |

**Reserve (live demo and presentation):** E-STAT1 「薪水的平均數比中位數高很多，代表什麼？」 quotes 「右偏分布（例如所得）的平均數通常大於中位數，報告時要說清楚用的是哪一個。」 (R34 投影片 7). It is the best question for a judge to type, but in the video it would repeat the deep dive's capability (plain words → quoted answer).

**Not shown, and why:** tourism, languages, social sciences and the humanities have no resources in the dataset; adding them would mean inventing material. The everyday accounting questions E-ACC1–3 are not shown until hybrid mode is tested.

**Together the four demonstrations cover:**
- searching without academic terms (A, 1);
- finding the passage inside a document (A);
- discovery across courses (A, 1) and semesters (A: 114-2 slides, 115-1 note);
- cross-language search in both directions (2, 3);
- related concepts across colleges (A's Atlas);
- four personas in three colleges, one of them signed out.

### 9.6 Presentation sequence and time (video ≈ 2:32, budget ≤ 2:45)

| Segment | Time | Share |
| --- | --- | --- |
| Opening: scattered knowledge; "One University. Every Discipline. One Search." | 0:00–0:10 | 10 s |
| Deep dive A: question, results and excerpts, slide 8, Concept Atlas | 0:10–0:55 | 45 s |
| Supporting 1–3: business, engineering, design | 0:55–1:33 | 38 s |
| Ecosystem: contribution, licence, review, the note becomes searchable | 1:33–2:03 | 30 s |
| Administration: course coverage across colleges | 2:03–2:15 | 12 s |
| Honesty and close: real versus simulated; core message | 2:15–2:32 | 17 s |

The script is in DEMO_PLAN.md §2, and the presentation outline in §4.

### 9.7 Update after the hybrid test (11 Dec, evening)
- **Primary unchanged.** In hybrid mode, everyday accounting improves (E-ACC1–3 pass the gate with the right passage first), so candidate C2 rises from 16 to 19 (criteria 5 and 6 → 3 and 2). A stays at 23, and C-IMG1 (the dark-photo question without 對比度) now passes too.
- **Business demonstration switched** from 「怎麼找出帳上金額異常的交易？」 to 「公司付了這個月的水電費，帳要怎麼記？」. It is the everyday scenario the review asked for, it shows matching by meaning (no shared accounting word), and it passes every check except the excerpt panel. It needs the model. The earlier question stays as the fallback because it works in both modes.
- **Recording mode is hybrid.** The video's results therefore follow `eval/results-hybrid.md`: R37 opens at 投影片 2 (not 3), R09 at 投影片 1 (not 9), and R38 appears first after approval. DEMO_PLAN.md §2 is updated. The reference screens keep showing first-visit keyword results with the download in progress, which is still accurate.
