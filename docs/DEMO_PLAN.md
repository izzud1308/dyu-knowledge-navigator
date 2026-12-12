# Competition Demo Plan

Status: Phase 3, updated in Phase 4 and on 12 Dec · Date: 2026-12-12

**12 Dec (D-74):** video production is postponed to a separate stage. The script (§2), subtitles and production specification (§5) stay here for that stage. The presentation is built (§4) and delivered on its own; the final submission ZIP is assembled after the video.
**Confirmed:**
- English narration with burned-in Traditional Chinese subtitles (D-52).
- No LLM in the build or the video (D-55).
- Problem description option C (D-53).
- Recording at a 1280 × 720 viewport, 100% zoom (D-50).

---

## 1. Which scenarios, and why

**Structure (D-68):** one deep dive plus three short demonstrations from other disciplines, under the core message **"One University. Every Discipline. One Search."** The selection and its test results are in DEMO_STRATEGY.md §9.

| Scenario | In the video? | Why |
| --- | --- | --- |
| A. Deep dive: 陳同學, 「照片太暗…」 (S1 with the Atlas, S4) | **Yes, 45 s** | A business student finds design and engineering knowledge without knowing its name; passes every check in the tested mode; visible before-and-after result |
| 1. Business: 「公司付了這個月的水電費，帳要怎麼記？」 | **Yes, 12 s** | Everyday words, no accounting terms; a student's worked example comes first (hybrid mode). Fallback without the model: 「怎麼找出帳上金額異常的交易？」 |
| 2. Engineering: Linh, "What is the difference between PVD and CVD?" (S2) | **Yes, 14 s** | English question, Chinese course slides |
| 3. Design: signed-out visitor, 「AI 介面的易用性要注意什麼？」 | **Yes, 12 s** | Chinese question, English checklist; public material without signing in |
| S5 Contribution → review → searchable | **Yes, 30 s** | The ecosystem grows, under governance |
| Curriculum coverage (coordinator) | **12 s** | Ties the product to Smart Campus Administration |
| Reserve: 「薪水的平均數比中位數高很多，代表什麼？」 | Live demo only | Best question for a judge to type; in the video it would repeat the deep dive |
| S3 Previous-semester discovery | No | Shown implicitly by semester labels (114-2 slides, 115-1 note) |

--- | --- | --- |
| S1 Technical concept search across courses | **Yes (hero)** | Shows the core value: find by concept, across courses, units and semesters, landing on the exact slide |
| S4 Related courses and prerequisites | **Yes, inside S1** | Shows the Atlas and the honest split between curated and AI-inferred links, in one extra click |
| S2 International cross-language search | **Yes** | Shows real multilingual retrieval; strong DYU relevance (international students) |
| S5 Contribution → review → searchable | **Yes** | Shows the ecosystem growing, governance and the administrative process |
| S3 Previous-semester discovery | No (covered by semester labels in S1 and the evaluation) | Saves time; same mechanism as S1 |
| Curriculum coverage (coordinator) | **10–15 s** | Ties the product to Smart Campus Administration |

---

## 2. Video script (≈ 2:30)

**Setup before recording:**
- Run the demo reset.
- Turn on semantic search once (「啟用語意搜尋？」 → 下載並啟用, or Settings; D-71), then pre-warm it: run one search and wait for 混合檢索. The model stays cached in that browser; the demo reset keeps it.
- Browser viewport exactly **1280 × 720 at 100% zoom** (D-50). This is the layout the design was drawn for; browser zoom would switch to the narrower tablet layout. For sharper text, record on a display with 150–200% OS scaling and let the recorder downscale, then use zoom-ins in the editor.
- Notifications off; bookmarks bar hidden.
- Use the hosted build or `npm run preview`.
- **Record in hybrid mode:** wait until the mode chip shows 混合檢索. The results below follow `eval/results-hybrid.md` (DEMO_STRATEGY.md §7.4, §9.7).
- **Check before recording.** Run Q24, Q25, E-ACC1 and E-UX3 and compare the top results with `eval/results-hybrid.md`. If the model is not ready, record the fallback business question 「怎麼找出帳上金額異常的交易？」 instead of E-ACC1. Approve R38 only before the re-run at 1:48. In the build, R38 is the note the contribution scene creates from the sample PDF (「使用範例檔案」); it gets its own id, and after approval it is first for the main query in hybrid mode (DEMO_STRATEGY.md §7.7).
  - The narration names the kinds of material (slides, a student note, colour-theory slides), not ranks.
  - If hybrid ranking changes them, adjust the line before recording.

Narration is English. Subtitles are Traditional Chinese translations of the narration, burned into the video (§5). A " / " in the subtitle column marks a new subtitle cue.

| Time | Screen and action | Narration (English) | Subtitles (zh-TW) |
| --- | --- | --- | --- |
| 0:00–0:10 | Title card 「一所大學、每個領域、一個搜尋」 / "One University. Every Discipline. One Search.", then Home: example questions from four programmes | DYU's course knowledge is scattered across seven colleges. Navigator brings it together: one university, every discipline, one search. | 大葉七個學院的課程知識散落各處。 / 一所大學、每個領域、一個搜尋。 |
| 0:10–0:20 | Persona 陳同學 (會計與資訊管理學系). Type 「照片太暗、對比度很低，怎麼讓細節變清楚？」. The understanding chip shows 影像增強. | Chen studies accounting. Her Python project has photos that are too dark, so she describes the problem in her own words. | 陳同學讀會計與資訊管理。 / 專題照片太暗，／她用自己的話描述問題。 |
| 0:20–0:33 | Results: 數位影像處理 slides (投影片 2), a student note (第 4 頁), 色彩學 slides (投影片 6). Source excerpts quote 「整張照片太暗、對比度低：先試直方圖等化。」 | The answers come from the College of Design and Arts: slides, a student's note and colour theory. A quoted sentence names the technique: histogram equalization. | 答案來自設計暨藝術學院：／投影片、學生筆記與色彩學。 / 引用的原文說出方法名稱：／直方圖等化。 |
| 0:33–0:42 | Open R37: it lands on the matching slide (投影片 2). Click slide 8 in the rail: the before-and-after figure with histograms | One click opens the exact slide. Here is the same night photo, before and after. | 點一下就打開那一頁。 / 同一張夜景，等化前後。 |
| 0:42–0:55 | Concept chip 直方圖等化 → Concept Atlas. 直方圖 (統計學(一), 管理學院), 色彩模型 (色彩學), 頻域濾波 ← 傅立葉分析 (工程數學, 工學院). Solid = curated; dashed = AI-inferred. | The Concept Atlas shows its foundations: histograms from Statistics, Fourier analysis from Engineering. One topic, three colleges. Dashed links still need a person's review. | 知識地圖顯示它的基礎：／統計學的直方圖、工程數學的傅立葉。 / 一個主題，連起三個學院；／虛線關聯仍待人工確認。 |
| 0:55–1:07 | Still 陳同學. Type 「公司付了這個月的水電費，帳要怎麼記？」. Result 1: 分錄練習筆記 第 2 頁 (a student's note), showing 「支付本月水電費 3,500 元：借 水電費 3,500；貸 現金 3,500。」; then 初級會計(二) and 初級會計(一). Zoom on result 1 and its meaning meter. | For her accounting class, she asks how to record this month's electricity bill, with no accounting terms. A senior student's note with the exact example comes first. | 會計課上，她問水電費帳要怎麼記，／沒用任何會計術語。 / 學長姐筆記裡的例題排在第一。 |
| 1:07–1:21 | Switch persona to Linh: the interface switches to English. Type `What is the difference between PVD and CVD?`. Results: 薄膜工程與實務 slides (投影片 1), the bilingual glossary, a Chinese student note; Chinese excerpts with an English key-terms table. | Linh, an international engineering student, asks in English. Her slides are in Chinese, so Navigator matches across languages and quotes them, with key terms in English. | 工程學程的國際生 Linh，／用英文提問。 / 教材是中文的：系統跨語言比對，／引用原文並附英文術語。 |
| 1:21–1:33 | Switch to 訪客 (not signed in). Type 「AI 介面的易用性要注意什麼？」. Result 1: the English AI-interface checklist from AI 創新設計 (original), labelled "Matched across languages". | A visitor who is not signed in asks a design question in Chinese, and finds an English checklist from the AI design program. | 未登入的訪客，／用中文問設計問題。 / 找到 AI 創新設計學程的／英文檢查清單。 |
| 1:33–1:48 | Back to 陳同學 → 分享筆記 → 使用範例檔案 (R38). Suggestions show their reasons; she keeps four concepts and picks her own course. Step 5: she chooses CC BY-NC 4.0 herself and ticks the three statements. Submit. | Chen shares what she learned. AI suggests topics and a course; she corrects them and chooses the licence herself. Nothing is preselected. | 陳同學分享她的筆記。 / AI 提出建議，由她修改；／授權也由她自己選，沒有預設。 |
| 1:48–2:03 | Switch to Reviewer: the queue holds her note and a flagged item → checklist → 核准並加入索引. Re-run her first question: her note now appears first. | A reviewer checks rights and academic integrity, then approves. The next student with the same question finds her note. | 審核人員檢查授權與學術誠信後核准。 / 下一位同學問同樣問題，／就會找到她的筆記。 |
| 2:03–2:15 | Switch to Coordinator → 課程覆蓋: the data, image and statistics table across three colleges, with gaps | For the university, the same data shows where knowledge is taught across colleges, and where materials are missing. | 對學校而言，同一份資料也看得出／知識在哪些學院教、哪裡缺教材。 |
| 2:15–2:25 | About page (real versus simulated) | Search and indexing are real. Sign-in and LMS connections are simulated, and every demo material is labeled. | 檢索與索引是真實運作。 / 登入與教學平台串接為模擬，／示範教材皆有標示。 |
| 2:25–2:32 | Closing card | One university. Every discipline. One search. | 一所大學、每個領域、一個搜尋。 |

**Closing card:**
- 「一所大學、每個領域、一個搜尋」 / "One University. Every Discipline. One Search."
- 大葉知識導航 DYU Knowledge Navigator, with the demo URL.
- 「學生競賽原型，非大葉大學官方服務」 / "Student prototype, not an official DYU service".

**Editing notes:**
- Speed up the typing and upload segments (1.5–2×).
- Use zoom-ins on:
  - the excerpt that names 直方圖等化;
  - result 1 of each supporting search (the persona chip stays visible);
  - the slide 8 figure;
  - the college labels in the Concept Atlas;
  - the licence step.
- Keep subtitle cues on screen for at least 1.2 s.

**Optional LLM mode:** not used (D-55). The video must not show or mention generated explanations.

---

## 3. Live demo variant (if judges ask)

- **Order:** deep dive A → supporting 1–3 → S5. Then let a judge type any query.
- **Safe judge queries** (from the test set): 「薪水的平均數比中位數高很多，代表什麼？」 (E-STAT1), "doping", "調整分錄", "histogram equalization", "lithography".
- **Only when the chip shows 混合檢索:** everyday questions without dictionary words, such as 「公司付了這個月的水電費，帳要怎麼記？」 (E-ACC1). In keyword mode they rank the right note first but show 「沒有足夠的來源」 (DEMO_STRATEGY.md §9.2).
- **Show honesty:** type a negative query such as "quantum tunneling in MRAM" to show the insufficient-evidence state.

**Fallbacks:**

| Problem | Fallback |
| --- | --- |
| No internet | The model is pre-cached, or loaded from `public/models` via `npm run fetch-model` (local preview only: the 118 MB ONNX file is too large for a normal git push). Otherwise the app shows "Keyword + concepts" mode; S1, S5 and the fallback business question still work. |
| Hosted site down | Run `npm run preview` locally. |
| Google Fonts blocked | Nothing to do: the app falls back to system fonts. |
| Something breaks | Play the video. |

---

## 4. Presentation outline (PDF, ≤ 12 slides, ≤ 1.8 MB)

**Built 12 Dec:** `DYU-Knowledge-Navigator-presentation.pptx` (12 slides, speaker notes, theme fonts Cambria and Calibri with Microsoft JhengHei for Chinese) and its PDF (1.46 MB). Screenshots come from the production build in a clean browser with semantic search on. Changes from the outline below: slides 6–7 split the deep dive from the supporting demonstrations, slide 11 combines evaluation and feasibility, and slide 12 closes with the roadmap and links. Slide 1 has a team placeholder to fill in.

| # | Slide | Content source |
| --- | --- | --- |
| 1 | Title: DYU Knowledge Navigator 大葉知識導航; tagline; presenter (individual participant) | PRODUCT_SPEC.md §1 |
| 2 | The administrative problem: no university-wide process to manage, license and search shared course resources. Phase 1 observations only. | PRODUCT_SPEC.md §3; Phase 1 |
| 3 | Who struggles and how (personas; "find knowledge without knowing where it is") | PRODUCT_SPEC.md §5 |
| 4 | What exists and the gap: TronClass, Uedu, library, NotebookLM | PRODUCT_SPEC.md §2 |
| 5 | Solution: three pillars, one platform | PRODUCT_SPEC.md §1 diagram |
| 6 | "One University. Every Discipline. One Search.": the deep dive (three screenshots) and a four-row table of the demonstrations (discipline, persona, question, where the answer was found), with the demo URL | DEMO_STRATEGY.md §9.5 |
| 7 | How the AI works, and what is real versus simulated | AI_ARCHITECTURE.md §2, §11 |
| 8 | Trust: permissions before retrieval, humans decide rights, takedown | GOVERNANCE.md §1, §5 |
| 9 | Value for campus administration, and what a pilot would measure (no claimed gains) | PRODUCT_SPEC.md §3; EVALUATION_PLAN.md §12 |
| 10 | Evaluation: test set and **measured** results only (74 queries; keyword + concept 110 / 124 checks, hybrid 117 / 124; every excerpt verbatim; 0 leaks; re-measure in the browser build) | EVALUATION_PLAN.md §10 |
| 11 | Feasibility and roadmap: static prototype with no API costs; pilot path | IMPLEMENTATION_PLAN.md §3, §5 |
| 12 | Thank you; links; one-line close | — |

**Slide language (proposed):** English text to match the narration, with a Traditional Chinese title under each English title for DYU judges. Screenshots come from the zh-TW interface, except the S2 screenshot (English interface).

---

## 5. Video production specification

| Setting | Value |
| --- | --- |
| Length | ≈ 150 s (≤ 165 s) |
| Resolution and frame rate | 1280×720, 15 fps (UI footage; record at 30 fps and downsample) |
| Video codec | H.264 (libx264), two-pass, target ≈ 240 kbps, `-preset slow` |
| Audio | AAC mono, 48 kbps, 44.1 or 48 kHz |
| Container | MP4 with `+faststart` |
| Target size | ≤ 5.5 MB (≈ 293 kbps × 150 s ≈ 5.5 MB) |

**Encoding (PowerShell; on macOS or Linux replace `NUL` with `/dev/null`):**
```
ffmpeg -y -i raw.mp4 -vf "scale=1280:-2:flags=lanczos,fps=15" -c:v libx264 -preset slow -b:v 240k -pass 1 -an -f mp4 NUL
ffmpeg -i raw.mp4 -vf "scale=1280:-2:flags=lanczos,fps=15" -c:v libx264 -preset slow -b:v 240k -pass 2 -c:a aac -b:a 48k -ac 1 -movflags +faststart DYU-Knowledge-Navigator-demo.mp4
```

**If the file is over budget:**
- Lower `-b:v` in steps of 20k.
- Or trim to 140 s.

**Subtitles (zh-TW, burned in):**
- **Why burned in:** the ZIP's MP4 must show them in any player, and soft subtitles are often hidden by default.
- **Style:**
  - Noto Sans TC or Microsoft JhengHei, about 30 px at 720p, white.
  - On an ink box (#182B25 at about 75% opacity), centred at the bottom, 24 px from the edge.
  - At most 2 lines and 18 characters per line.
- **Content:**
  - Cue text comes from the subtitle column in §2; " / " starts a new cue and "／" a new line.
  - Keep important interface details above the bottom 100 px while subtitles are on screen.
- **Easiest path:** add the subtitles in the video editor before encoding.
- **Command-line path:** write `subs-zh.srt` in the same folder and add the filter to both passes:
  ```
  -vf "scale=1280:-2:flags=lanczos,fps=15,subtitles=subs-zh.srt:force_style='FontName=Noto Sans TC,FontSize=12,PrimaryColour=&H00FFFFFF,OutlineColour=&H40252B18,BackColour=&H40252B18,BorderStyle=3,Outline=4,Shadow=0,MarginV=10'"
  ```
  - `FontSize` and `MarginV` are in a 288-line space: 12 ≈ 30 px and 10 ≈ 25 px at 720p.
  - This needs an ffmpeg build with libass; the common Windows builds include it.
  - Test on a 10-second clip first.

**Check before packaging:**
- Text on slides and results must stay readable. If it is not, increase the browser zoom and re-record rather than raising the bitrate.
- Captions or zoom callouts are added in the editor before encoding.

---

## 6. Registration form: problem description (≤ 50 characters)

Counts include full-width punctuation, counted with Python `len()`.

| Option | 中文 (characters) | English translation | Notes |
| --- | --- | --- | --- |
| A | 全校教學資源分散於各課程與學期，缺乏統一管理、授權與檢索流程，學生難以跨課查找，知識隨畢業流失。 (48) | University teaching resources are scattered across courses and semesters, with no unified process for managing, licensing or searching them. Students find it hard to locate materials across courses, and knowledge is lost when students graduate. | Most complete. The last two clauses are hypotheses that the Phase 2 survey is meant to test. |
| B | 教學資源散落各課程與學期，缺乏統一管理與檢索，學生難跨課查找，知識隨畢業流失。 (39) | Teaching resources are scattered across courses and semesters, with no unified management or search. Students struggle to find them across courses, and knowledge leaves with graduates. | Shorter; drops "licensing" (授權), which is part of the administrative angle |
| **C (chosen, D-53)** | 課程教材與學習資源缺乏全校統一的管理、授權與檢索機制，跨課跨學期查找困難。 (37) | Course and learning resources lack a university-wide mechanism for management, licensing and search, so finding materials across courses and semesters is difficult. | Closest to the Phase 1 evidence (no such system found) |

---

## 7. Judge questions: prepared answers

| Question | Answer (short) |
| --- | --- |
| How is this different from Uedu? | Uedu tutors *inside* a course, and DYU adoption is unverified. Navigator *finds* DYU knowledge *across* courses, semesters and departments, keeps it with governance, and can hand off to Uedu. |
| Why not just use Gemini or NotebookLM? | They are free in Google Workspace for Education, but they work on files the student already has. Navigator discovers material the student has never seen, with DYU permissions and course context. |
| Is the AI real? | Yes for retrieval: multilingual embeddings run in the browser, plus BM25 and fusion. Any query works, not just scripted ones. The source excerpts are selected by the system and quoted word for word; nothing is generated. Login and LMS connections are simulated and labeled. |
| Is this DYU's real course material? | No. Course names are real and public. Materials are open-licensed, our own notes, or synthetic content clearly labeled. We did not use any lecturer's real material. |
| Who owns lecturer slides? | It depends on employment terms and DYU policy, so Navigator requires lecturer opt-in plus university policy. AI never decides rights. |
| What if a student uploads an exam? | The attestation forbids it, rule-based flags alert the reviewer, nothing is public before review, and reports hide items immediately. |
| What would it cost DYU? | The prototype runs as static files with no API fees. Production needs a database, a search service, storage and optionally a campus-hosted model. Sizing would come from a pilot. |
| Privacy? | The prototype keeps everything in the browser with fictional personas. Production would use SSO, minimal data, aggregate logs and a PDPA review. |
| What if the AI is wrong? | Results show sources and exact pages. Source excerpts only quote retrieved passages, and the system says when the evidence is insufficient. AI-suggested metadata and AI-inferred links stay labeled until a human confirms them. |
| How would it connect to TronClass? | Only through an approved API or export. We found no public API, so the prototype simulates it and says so. |
| Why would students contribute? | Credit (attribution), their own license choice, visibility to juniors, and collections that help their own study. Whether this motivates enough students is a pilot question. |
| How do you measure success? | A test set with graded relevance, leak tests and an ablation (EVALUATION_PLAN.md). For a pilot: time to useful result, contributions and coverage. No gains are claimed yet. |
