# DYU Knowledge Navigator — Product Specification (PRD)

Status: Phase 3, updated in Phase 4 with your confirmed decisions (PROJECT_STATE.md §4) · Date: 2026-12-11
Related: PROJECT_STATE.md · MVP_SCOPE.md · AI_ARCHITECTURE.md · DATA_SCHEMA.md · DEMO_DATA_SPEC.md · GOVERNANCE.md · EVALUATION_PLAN.md · IMPLEMENTATION_PLAN.md · DEMO_PLAN.md

---

## 1. Product definition

| Item | Definition |
| --- | --- |
| Name | **DYU Knowledge Navigator**. Suggested Chinese name: 大葉知識導航 (working name, please confirm) |
| Tagline (EN) | Find what DYU knows: across every course, semester and department. |
| Tagline (ZH) | 跨課程、跨學期、跨系所，找到大葉的知識。 |
| Value proposition | Students search DYU's academic materials by concept, in Chinese or English, and land on the exact slide or page in any course, semester or department. Materials that people choose to share become part of a governed, growing knowledge base. |
| Central idea | Students can find academic knowledge without already knowing where it is, and valuable materials do not disappear when students graduate. |

### Problem statement

DYU's course materials sit in several places:
- TronClass, organized by course.
- Per-course AI tutors on Uedu, where teachers use it.
- The library, for published literature.
- Informal channels between students.

**What Phase 1 found:**
- No service that organizes DYU material by **concept** across courses, semesters and departments.
- No university-wide process for recording, licensing and searching the materials that students and lecturers are willing to share.

That missing process is the administrative issue this entry addresses.

**What is still a hypothesis.** The student-side consequences are hypotheses that the Phase 2 survey and interviews are designed to test:
- Time lost searching for material that exists elsewhere.
- Useful notes disappearing when their authors graduate.

### Target users

- **Primary:** DYU undergraduates in all seven colleges. Two focus personas: engineering and semiconductor students, and international students.
- **Secondary:**
  - Student contributors.
  - Reviewers, meaning library or academic-affairs staff who approve shared material.
  - Curriculum coordinators.
- **Future:** lecturers who choose to publish their course materials.

### Three pillars, one data model

The three pillars are three views of the same graph, not three products. Every resource belongs to courses and concepts. Every passage belongs to a resource and a page or slide.

```mermaid
flowchart LR
  subgraph Atlas["Pillar 3 · Knowledge Atlas"]
    College --> Unit[Department / Program] --> Course
    Concept -- prerequisite / related --> Concept
    Course -- teaches --> Concept
  end
  subgraph Repo["Pillar 2 · Resource Repository"]
    Resource -- belongs to --> Course
    Resource -- covers --> Concept
    Resource --> Page[Page / Slide] --> Passage
  end
  subgraph Disc["Pillar 1 · Intelligent Discovery"]
    Query --> Passage
    Query --> Concept
  end
```

**Core loop:** discover → open at the exact page → save → contribute → review → discoverable for the next cohort.

**What Navigator is not:**
- It is not an LMS, and it replaces nothing in TronClass, Uedu or the library.
- It is not a general-purpose chatbot.
- It is not a channel for exam papers or graded work.
- It has no connection to official assignment submission.

---

## 2. Core product differentiation

| Student need | TronClass (LMS) | Uedu | Library (Summon + AI Research Assistant) | AI notebooks (e.g. NotebookLM) | **Navigator** |
| --- | --- | --- | --- | --- | --- |
| Find a concept across courses, semesters and departments | Not verified (quick test pending) | Not documented; retrieval runs per course | No: covers published literature | Only across files the user uploaded | **Yes** |
| Reach permitted material outside one's own enrollment | Typically enrolled courses only (to verify) | Not documented | n/a | No: own files only | **Yes, where owners opt in** |
| Land on the exact page or slide | n/a | Page or slide kept in course retrieval (not for DOCX) | Item level | Yes, in own files | **Yes** |
| University-wide concept and curriculum map | Not found | One graph per course | No | No | **Yes** |
| Governed student contributions (license choice, review) | Not found | Study-group sharing; no license choice or review step documented | No | No | **Yes** |
| Ask in English, find Chinese material | n/a | Not documented | Not verified | Not verified | **Yes** |
| Tutoring and explanation | Not found | Yes (its strength) | Short overview | Yes | Limited, cited explanations of *found* sources, plus hand-off |

"Not found" means Phase 1 found no evidence of the feature; it was not tested inside DYU's TronClass.

**The closest general-purpose alternative.** Gemini and NotebookLM are included at no cost in Google Workspace for Education. They are strong at explaining sources a student *already has*. They cannot discover DYU material the student has never seen, which is the gap Navigator targets.

**Positioning line.** TronClass runs the course. Uedu tutors inside a course. The library finds published literature. **Navigator finds DYU's own knowledge across all of them, and keeps it.**
(ZH: TronClass 管課程，Uedu 教單一課程，圖書館找出版文獻；**知識導航**跨越它們找到大葉自己的知識，並把它留下來。)

**Uedu policy.** Uedu is a benchmark, not a dependency. DYU-wide adoption is unverified. Navigator may offer a hand-off link to Uedu, but no feature requires it.

---

## 3. Competition positioning and administrative relevance

The registration form asks for a ≤ 50-character description of a **campus administrative process issue**. The poster allows themes to be combined. So:

- **Submission framing:** Smart Campus Administration. The project covers academic information management, governance of shared resources, preservation of institutional knowledge, and academic support services.
- **User value:** Smart Campus Life, meaning everyday studying.

| Administrative process | Today (evidence from Phase 1) | With Navigator |
| --- | --- | --- |
| Managing course resources | Kept in separate per-course containers; no university-wide registry found | A resource registry with metadata, owner, license and access level |
| Permission and licensing of shared material | No shared process found | A contribution and review workflow that records license choice, originality attestation and reviewer decision |
| Preserving knowledge across cohorts | Shared material leaves with graduates (hypothesis to validate) | A governed repository; approved material stays findable |
| Curriculum information | Syllabi are PDFs with structured lookup only | A course-to-concept map for advising and curriculum review (overlaps, sequences) |
| Academic support | Students ask seniors or staff (hypothesis) | Self-service discovery. It is *designed to* reduce repeat requests; this must be measured, not claimed. |

No efficiency gains are claimed. EVALUATION_PLAN.md defines what a pilot would measure.

---

## 4. User roles

| Role | Who | Can do | In the prototype |
| --- | --- | --- | --- |
| Student | Any DYU student | Search; view permitted material; save to collections; contribute | Default persona |
| International student | DYU student, English-first | Same as Student, with an English interface | Persona "Linh" |
| Contributor | Any student who uploads | Submit material with a chosen license; track its status | Contribution wizard |
| Reviewer | Library or academic-affairs staff | Approve or reject submissions; correct metadata; handle reports | Role switch → Review queue |
| Curriculum coordinator | Department staff or faculty | View concept coverage across courses | Role switch → Insights (P1) |
| Lecturer | Owner of course materials | Opt in to publish materials; set access level | Simulated: shown as a source of "restricted" items |
| Administrator | IT or library | Settings, takedowns, audit | Future |

---

## 5. User scenarios and journeys

All personas are fictional. Course names are verified DYU names (see DEMO_DATA_SPEC.md). Course *materials* are synthetic or openly licensed, and are labeled as such.

### S1 · A problem described in everyday words, answered across colleges (hero scenario; D-57)
- **Persona:** 陳同學 (fictional), a second-year student in Accounting and Information Management (會計與資訊管理學系). Her 人工智慧與Python project uses photos taken at night, and many are too dark.
- **Goal:** make the photos clearer, without knowing what the technique is called or which course teaches it.
- **Journey:**
  1. Types 「照片太暗、對比度很低，怎麼讓細節變清楚？」.
  2. The query chips show what Navigator understood: concept *影像增強 image enhancement* (from 對比度), also searching 對比增強, 提高對比.
  3. Results come from the College of Design and Arts:
     - 數位影像處理 (Digital Image Processing) slides, 114-2;
     - a student's note from the same course, 115-1;
     - 色彩學 (Color Theory) slides on brightness in HSV.
  4. The source excerpts quote 「整張照片太暗、對比度低：先試直方圖等化。」: she learns the technique's name from a quoted source.
  5. Opens the slides. She moves to **slide 8**, a before-and-after figure with histograms.
  6. Saves the slide to her collection 「期末專題：照片前處理」.
- **Success:**
  - The top 3 resources answer the question, each with an exact slide or page.
  - At least two verbatim excerpts.
  - Tested in keyword + concept mode (DEMO_STRATEGY.md §4).
- **Real or simulated:** retrieval is real. Materials are synthetic or author-original and labeled.

### S2 · An international student searching across languages
- **Persona:** Linh (fictional), an international student from Vietnam in the Semiconductor program, whose course materials are mostly in Chinese. Her interface is set to English.
- **Goal:** understand how two chip-coating methods differ.
- **Journey:**
  1. Asks in English: *"What is the difference between PVD and CVD?"*. No language filter is needed.
  2. Results:
     - Chinese slides from 薄膜工程與實務 (slide 9, step coverage);
     - the semiconductor glossary;
     - a student's note on sputtering.
  3. The Chinese results carry "Matched across languages"; the bilingual glossary does not, because it is in both languages.
  4. Reads the source excerpts: Chinese sentences quoted from the slides, with an English key-terms table.
- **Success:** at least two of the top three results are Chinese-language resources, with citations (tested in keyword + concept mode: all 3 listed results; 2 verbatim excerpts from R09).
- **Real or simulated:**
  - Cross-language matching is real.
  - In keyword + concept mode it works through the bilingual concept dictionary.
  - The embedding model extends it to words outside the dictionary (DEMO_STRATEGY.md §7).
  - No generated explanation is used (D-55).

### S3 · Material from previous semesters
- **Persona:** 陳同學, earlier in the year.
- **Goal:** revise adjusting entries before an exam.
- **Journey:**
  1. Searches *"調整分錄 練習"*.
  2. Results span 113-1 to 115-1: a note written by a student who has since graduated, a practice set, and an English study guide.
  3. Switches the course page to timeline view, which shows resources by semester.
- **Success:** results from at least two semesters, with each semester clearly labeled.
- **Real or simulated:** retrieval is real; contributors are fictional.

### S4 · Prerequisites across colleges (Concept Atlas)
- **Persona:** 陳同學, continuing from S1.
- **Journey:**
  1. From the viewer's concept chips, opens *直方圖等化 histogram equalization*.
  2. The graph shows:
     - its parent, *影像增強*;
     - its prerequisites, *直方圖* (part of *敘述統計*) and *色彩模型*;
     - a related technique, *頻域濾波*, which builds on *傅立葉分析*.
  3. Every node names the college that teaches it:
     - 統計學(一) in her own College of Management;
     - 色彩學 and 數位影像處理 in Design and Arts;
     - 工程數學 in Engineering.
  4. Solid edges are curated. One dashed edge, to *Python 資料處理*, is AI-inferred and labeled as unconfirmed.
  5. Follows the learning path 直方圖 → 色彩模型 → 直方圖等化. A search for 直方圖 shows it taught in 統計學(一), 人工智慧與Python and 數位影像處理.
- **Success:** a visible distinction between curated and AI-inferred relationships, with every edge's source inspectable.

### S5 · Contributing a new resource
- **Persona:** 陳同學 shares her own note, 「用 Python 讓太暗的照片變清楚」 (sample file R38, 3 pages).
- **Journey (six steps, as in the brief):**
  1. Uploads the PDF.
  2. Navigator extracts the text page by page.
  3. Suggestions:
     - **Concepts:** dictionary matches, each with its number of mentions; when semantic search is on, also up to three
       concepts by meaning (embedding similarity to the concept definitions, labelled 「依語意」 with page and similarity;
       D-78, evaluated in `eval/results-ai.md`).
     - **Courses:** ranked by shared concepts. The top one is 數位影像處理; she picks her own course, 人工智慧與Python.
     - **Type and language.**
  4. She confirms the title, semester and description.
  5. She chooses the license (CC BY 4.0, CC BY-NC 4.0, DYU only, or private) and attests that the work is original. The AI never decides rights.
  6. A similarity check runs, and the note is submitted. A reviewer (role switch) approves it, and it becomes searchable at once: the same question now finds her note.
- **Success:** after approval, the note ranks first for 「Python 直方圖等化 照片太暗」 and second for the S1 question, with its license shown.
- **Real or simulated:** extraction, suggestions, the similarity check and indexing are real and run in the browser. Only the suggestions by meaning and the similarity check use the model; the other suggestions are rules. Accounts, notifications and persistent storage beyond this browser are simulated.

### S6 · Technical depth: a derivation with mathematics (kept from Phase 3)
- **Persona:** 林同學 (fictional), third year, Semiconductor program.
- **Journey:**
  1. Searches 「MOSFET 臨界電壓推導」 (or the brief's English Q01).
  2. Results:
     - an Electronics II student note;
     - a practice set;
     - Semiconductor Device Physics slides with the full derivation and rendered formulas.
- **Use:** a homepage example and live Q&A; regression queries Q01, Q05, Q17 and Q22. Not in the video.

**Selected for the competition demo:** S1 with S4 woven in, S2, and S5, plus a 10-second curriculum-coverage view for the administration theme. The selection evidence is in DEMO_STRATEGY.md; the script is in DEMO_PLAN.md.

---

## 6. Functional requirements

P0 = essential, P1 = supporting, P2 = optional (see MVP_SCOPE.md).

### Discovery
| ID | Requirement | Acceptance criteria | Priority |
| --- | --- | --- | --- |
| FR-D1 | Search accepts Traditional Chinese, English or mixed queries | Up to 200 characters; Enter runs the search; filters live in the URL (`?q=&lang=&course=`) | P0 |
| FR-D2 | Query understanding is visible | Chips show detected language, linked concepts (zh and en labels), and intent (type, "derivation" → has_math). Chips can be removed. | P0 |
| FR-D3 | Hybrid retrieval | Lexical results arrive in under 300 ms. Semantic re-ranking is applied once the model is ready, and the state is always shown. | P0 |
| FR-D4 | Passage-level results | Each result shows: title, type, course, department, semester, language, page or slide, highlighted excerpt (≤ 240 characters), why-matched signals, provenance, license and access badges | P0 |
| FR-D5 | Filters with counts | College, department or program, course, semester, type, language, access, provenance | P0 |
| FR-D6 | Cross-language retrieval | An English query retrieves relevant Chinese passages and the reverse; labeled "Matched across languages" | P0 |
| FR-D7 | Insufficient-evidence state | If nothing passes the threshold, say so and suggest related concepts. Never pad the results. | P0 |
| FR-D8 | Source excerpts (formerly "Ask these sources") | Extractive evidence with citations, shown automatically beside the results when the evidence is strong enough. Restricted content is never used. The LLM explanation mode is deferred (F-14, D-55). | **P0** (D-43) |
| FR-D9 | Related resources | "More like this" from embeddings and shared concepts | P1 |
| FR-D10 | Compare two sources | Side by side, aligned by concept | P2 |

### Repository
| ID | Requirement | Acceptance criteria | Priority |
| --- | --- | --- | --- |
| FR-R1 | Resource page | Slide and page navigation; deep link `#p=9`; passage highlight; KaTeX math; figure captions | P0 |
| FR-R2 | Metadata and rights panel | All metadata fields, the license with attribution text, provenance, and a verified or AI-suggested status per field | P0 |
| FR-R3 | Repository browse | Empty-query search with facets; sort by course, semester or date | P0 |
| FR-R4 | Contribution wizard | The six steps of S5; accepts `.pdf`, `.md` and `.txt`; extraction keeps page numbers | P0 |
| FR-R5 | AI suggestions | Each shows its confidence and its basis (alias match or semantic similarity). Rights fields are never AI-filled, and nothing publishes without a human. | P0 |
| FR-R6 | Duplicate check | Shows the most similar existing passages with similarity scores, to both contributor and reviewer | P0 |
| FR-R7 | Review queue | Reviewer checklist; approve or reject with a reason; approval indexes the resource; the contributor sees the status | P0 |
| FR-R8 | Collections | Save a resource or passage with a note; optional due date and checklist | P1 |
| FR-R9 | Library hand-off | Textbook metadata cards and links to the DYU catalog and Summon search | P1 |
| FR-R10 | Report a problem | Report button → item hidden pending review (simulated takedown) | P2 |

### Atlas
| ID | Requirement | Acceptance criteria | Priority |
| --- | --- | --- | --- |
| FR-A1 | Explore hierarchy | All 7 colleges and verified units; demo coverage counts; empty units say "No demo resources yet" | P0 |
| FR-A2 | Course page | Verified fields with a source link; concepts with provenance labels; resources by semester (timeline); related courses | P0 |
| FR-A3 | Concept page | zh and en labels; a short definition with its citation or an "author-written" label; a prerequisite and related-concept graph with a provenance legend; where it is taught; top resources | P0 |
| FR-A4 | Coverage view | Concept × course matrix for a program; cells show resource counts and mapping provenance | P1 |
| FR-A5 | Global atlas map | Graph of all concepts | P2 |

### Cross-cutting
| ID | Requirement | Acceptance criteria | Priority |
| --- | --- | --- | --- |
| FR-X1 | Provenance badges | Every resource and result shows one of: Official public data · Open licensed · Original demo · Synthetic demo · Simulated integration · Metadata only | P0 |
| FR-X2 | Restricted items | Metadata-only result with "Request access (simulated)"; no excerpt; excluded from AI answers | P0 |
| FR-X3 | Persona and role switcher; demo reset | Switching changes what is visible and which actions are allowed | P0 |
| FR-X4 | About this demo | Lists what is real and what is simulated, plus data sources and licenses | P0 |
| FR-X5 | Interface languages | zh-TW by default; complete English interface; toggle 中 / EN | **P0** (D-44) |
| FR-X6 | Settings | Language, persona, semantic-model status, reset; AI explanations shown as not enabled | P1 |

---

## 7. Non-functional requirements

| Area | Requirement |
| --- | --- |
| Performance | First load under 3 s on a mid-range laptop, excluding the model. Lexical search under 300 ms. The semantic model (≈ 135 MB with its tokenizer) downloads once, with progress shown, and is cached by the browser. Warm semantic queries should take under 1 s (target; measure). |
| Reliability | No backend needed. Works offline after the first load (lexical search plus the cached model; system fonts if Google Fonts is unreachable). No LLM is used in the competition build. |
| Accessibility | Target WCAG 2.2 AA for contrast, keyboard navigation, visible focus, labels and alt text. The suggested primary #098C6E reaches only 4.21:1 on white, so it is not enough for small text. Use it for large elements and accents. Use a darker shade (e.g. #087B61, 5.23:1 on white and 4.67:1 on mint) or #065F46 for links, small text and white-text buttons (see PROJECT_STATE.md §6). |
| Compatibility | Latest Chrome or Edge on Windows. Responsive down to 360 px. |
| Privacy | No real personal data. Browser storage only. No analytics or trackers. |
| Transparency | Every simulated item is labeled. "AI-suggested" is never shown as "verified". |
| Maintainability | TypeScript strict mode; schema validation on all data files; unit tests for the search core |

---

## 8. Information architecture

### Page inventory (16 requested pages → 9 screens)

| Screen | Merges these requested pages | Purpose | Interactive in prototype? |
| --- | --- | --- | --- |
| **Home** | Homepage, Global search | Search-first landing; suggested concepts; entry points to Explore and Contribute | Yes (P0) |
| **Search** | Search results, Academic resource library | Results with filters. An empty query becomes repository browsing. | Yes (P0) |
| **Resource** | Document details, Document preview | Viewer with page/slide navigation plus metadata, rights and related resources | Yes (P0) |
| **Explore** | College and department explorer, Academic program pages | College → department or program → courses; coverage counts | Yes (P0) |
| **Course** | Course pages | Verified info, concepts, resources by semester | Yes (P0) |
| **Concept** | Concept atlas | Concept card, neighborhood graph, where taught, resources; full-map toggle in P2 | Yes (P0) |
| **Contribute** | Student contribution page | Six-step wizard and "My submissions" | Yes (P0) |
| **My Space** | Personal collections, Academic workspace, Assignment organizer | Collections with optional due dates and checklists; saved searches | Yes (P1) |
| **Review** | Moderation interface | Queue and reviewer checklist (role-gated) | Yes (P0) |
| **Settings / About** | Settings | Language, semantic status, persona, reset, AI explanations (not enabled); About this demo | Yes (P0 About, P1 Settings) |
| Insights | (new; administration theme) | Curriculum coverage matrix (role-gated) | Yes (P1) |

### Navigation

- **Primary (top bar):**
  - Search
  - Explore
  - Contribute
  - My Space
- **Utility (right side of the top bar):**
  - Global search field (⌘/Ctrl + K)
  - zh/EN toggle
  - Persona switcher
- **Secondary:**
  - Review (with pending count; reviewer role)
  - Insights (coordinator role)
  - Settings
  - About this demo (in the footer, and as a "Demo" badge in the header)
- **In-page:** breadcrumbs (College › Department › Course › Resource); tabs on Course (總覽 Overview · 資源 Resources · 概念 Concepts · 課程關係 Course relations). Phase 4 made the Concept page a single page (graph, learning path, resources; UI_SPEC.md §8).

### Global search behavior
- The field is available on every page. ⌘/Ctrl+K opens a palette with recent queries, matching concepts (with aliases) and matching courses.
- Typing suggests concepts and courses as you type. Enter opens Search with the state in the URL, so searches are shareable and repeatable.
- **Progressive results:**
  1. Lexical results render immediately.
  2. When the semantic model is ready, results re-rank and the indicator changes from "Keyword + concepts" to "Hybrid".
  3. If the model fails to load, the page stays in keyword + concept mode and says so.

### Page relationships
```mermaid
flowchart LR
  Home --> Search
  Search --> Resource
  Search --> Concept
  Search --> Course
  Resource --> Course
  Resource --> Concept
  Concept --> Course
  Course --> Resource
  Explore --> Course
  Contribute --> Review --> Search
  Resource --> MySpace[My Space]
  Search --> MySpace
```

### Main actions by screen
| Screen | Main actions |
| --- | --- |
| Search | Refine filters; open at page; save; view concept; view course; more like this; read source excerpts (P0, automatic) |
| Resource | Page through; copy citation; save passage; open related; see rights and provenance; report (P2) |
| Concept | Explore prerequisites; open "where taught"; see top resources; follow pathway |
| Course | Switch semester; see concepts; open resources; see related courses |
| Contribute | Upload; review suggestions; confirm metadata; choose license; submit |
| Review | Inspect submission; see duplicates; approve or reject |
| My Space | Create a collection; add a due date and checklist; open saved passages |

### Search result interactions
- Clicking a result opens Resource at the cited page with the passage highlighted.
- Phase 4 layout: the side column holds the source excerpts, and a click opens the viewer. A docked preview is optional at 1440px and wider (not P0).
- **Per-result actions:**
  - Open at page
  - Save
  - Copy citation (format in UI_COPY.md `viewer.cite.text`, with the slide or page number)
  - Concept
  - Course
  - More like this
- **Restricted results** show metadata only, with "Request access (simulated)".

### Resource discovery workflow
```mermaid
flowchart TD
  A[Type a concept, zh or en] --> B[Query understanding: language, concepts, intent]
  B --> C[Lexical results now]
  B --> D[Semantic results when model ready]
  C --> E[Fused ranking + filters]
  D --> E
  E --> F{Strong evidence?}
  F -- yes --> G[Open at exact page] --> H[Save / related / concept]
  F -- no --> I[Say so + suggest related concepts]
```

### Contribution workflow
```mermaid
flowchart TD
  U[Upload PDF / MD / TXT] --> X[Extract text by page]
  X --> S[AI suggests concepts, course, type, language]
  S --> C[Student confirms metadata]
  C --> L[Student chooses license + attests originality]
  L --> D[Duplicate check]
  D --> Q[Submitted: pending review]
  Q --> R{Reviewer}
  R -- approve --> I[Indexed → searchable]
  R -- reject --> N[Reason shown to student]
```

### Mobile behavior
- One column.
- Filters open in a bottom sheet.
- Result cards are compact (title, course, page, excerpt).
- The viewer is full-screen with swipe between pages.
- The concept graph becomes a list on screens under 768 px.
- The Contribute wizard works one step per screen.
- Review and Insights are desktop-first.

---

## 9. Content labels and trust rules

1. Every resource carries a **provenance** label and a **license**. There are no exceptions.
2. Synthetic material is mapped to real course names only to show the architecture. It displays a banner: *"Synthetic demo content. Not official course material."*
3. No real lecturer names appear on synthetic material. Instructors appear as "Demo lecturer (placeholder)".
4. Metadata fields record their source: `verified` (official source), `curated` (author), `ai_suggested` or `confirmed` (by a human).
5. Restricted items never show content excerpts and are never passed to AI.

## 10. Out of scope
- Real DYU authentication.
- Connections to SIS, TronClass or iCare.
- Official assignment submission.
- Production storage and moderation.
- OCR and formula OCR.
- Image search.
- Analytics.
- Payments.
- Anything that implies an integration DYU has not approved.
