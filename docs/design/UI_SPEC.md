# UI Specification: screens, navigation and workflows

Status: Phase 4 · Date: 2026-12-11

**Read with:**
- DESIGN_SYSTEM.md for tokens and components.
- UI_COPY.md for strings.
- CLAUDE_CODE_HANDOFF.md for the build.

**Canvas artboards** (link: https://claude.ai/artifact/538oU3TQJztk7YDiD16joY):

| Page | Artboards |
| --- | --- |
| Core screens | Main (Home), Search, SearchEN, Viewer, Explore, Course, Concept, Contribute, ContributeLicense, Review |
| More screens | MySpace, Insights, Settings, About |
| States and mobile | SearchStates, MobileHome, MobileSearch, MobileViewer, MobileContribute |
| Shared parts | TopBar, TabBar |

Each section below names its artboard. All sample content comes from the demo dataset (DEMO_DATA_SPEC.md); the text, results, counts and references shown on the artboards come from the retrieval test runs in DEMO_STRATEGY.md and `eval/artdata.json`.

**Demonstration content (D-57):**
- **Main story:** 陳同學（虛構） asks 「照片太暗、對比度很低，怎麼讓細節變清楚？」 and finds 數位影像處理 and 色彩學 material (College of Design and Arts).
- **Concept Atlas:** connects that material to the histogram in 統計學(一) (College of Management) and to Fourier analysis in 工程數學 (College of Engineering).
- Semiconductor and accounting material remains as homepage examples, the multilingual segment, and regression tests.

**Spec conventions:**
- Sizes are CSS px at the 1280 reference width.
- Token names in backticks.
- "zh / en" pairs give both interface languages; full strings are in UI_COPY.md.

---

## 1. App shell and navigation structure

### 1.1 Top bar (all desktop screens)
- **Size and look:** height `topbar-height` (56px); `bg-page`; bottom `border-hairline`; padding 0 24px.
- **Content, left to right:**
  1. Wordmark (links to Home).
  2. Primary nav: 搜尋 Search · 探索 Explore · 分享筆記 Share a note · 我的空間 My Space. Reviewers also get 審核 Review (with a count); coordinators get 課程覆蓋 Coverage.
  3. Quick search trigger, 232px wide ("搜尋概念或課程" + `/` hint). Hidden on Home and Search.
  4. 中 / EN segmented control.
  5. Persona chip: avatar, name with （虛構）, role. It opens the persona menu, which links to Settings.
  6. 示範 Demo badge (amber), linking to About.
- **Active item:** `text-primary` with a 2px `brand` underline. Inactive items use `text-secondary`.
- **Keyboard:** `/` or Ctrl K opens the command palette from anywhere except text inputs. `g` then `s`, `e`, `c` or `m` jumps to the primary destinations (optional).

### 1.2 Routes (hash routing, from IMPLEMENTATION_PLAN.md)
| Route | Screen | Artboard |
| --- | --- | --- |
| `#/` | Home | Main |
| `#/search?q=&college=&course=&sem=&type=&lang=&prov=&access=&view=` | Search (empty `q` = browse the repository) | Search, SearchEN, SearchStates |
| `#/r/:resourceId?p=9&q=…` | Resource viewer at page or slide `p`, with matches for `q` | Viewer |
| `#/explore`, `#/explore/:collegeId/:unitId` | Explorer | Explore |
| `#/course/:courseId?tab=` | Course | Course |
| `#/concept/:conceptId?depth=2` | Concept Atlas | Concept |
| `#/contribute/:step` (1–6), `#/contribute/done/:submissionId` | Contribution wizard | Contribute, ContributeLicense |
| `#/me/collections/:id`, `#/me/history`, `#/me/submissions` | My Space | MySpace |
| `#/review?tab=pending&id=` | Review (reviewer only) | Review |
| `#/insights?units=&sem=` | Coverage (coordinator only) | Insights |
| `#/settings#section` | Settings | Settings |
| `#/about` | About this demo | About |

- **Interface language** is stored in settings. A shared link can carry `ui=en` (or `ui=zh`), which sets it on arrival.
- **`lang`** in a search URL is always the *content* language filter, never the interface language.
- **Persona** is stored in settings and is never put in the URL.

### 1.3 Page header pattern
Breadcrumbs (`body-s`) → title (`display-l` serif for resources, concepts, courses and units; `display-m` for workflow pages) → English or secondary line (`body`, `text-secondary`) → meta row and badges → source line (`body-s`, `text-tertiary`). Actions sit right-aligned on the title's baseline row and wrap below it on narrow screens.

### 1.4 Footer
Footers appear on Home and About only: 「大葉知識導航｜學生競賽原型，非大葉大學官方服務。」 plus links to About, Settings and sources. Working screens have no footer.

### 1.5 Command palette (artboard SearchStates, panel 4)
- **Container:** 520px wide, `radius-xl`, `shadow-3`, over an ink scrim at 16%.
- **Contents:**
  - Input in `input-l` at 16px.
  - Groups: 概念 (with resource counts), 課程, 最近的搜尋.
  - Footer hints: ↑ ↓ 選擇, Enter 開啟, / 隨時開啟.
- **Keys:** Enter on a concept opens the Concept page; Enter on free text opens Search; Esc closes and returns focus.

---

## 2. Global search behavior

| Phase | What the user sees | Rules |
| --- | --- | --- |
| Typing | Command palette or the field's own suggestions: concepts (zh + en), courses | Suggestions come from aliases (instant); no network |
| Submit | URL updates; lexical results render immediately (< 300 ms target) | Mode reads 「關鍵字＋概念」 while the model loads |
| Model loading (first visit) | Mode `loading` with % bar; banner text in SearchStates panel 1 | Never block results on the model. The download starts when the first page is idle. The reference screens (Home, Search, SearchEN) show this state because their results are the tested keyword + concept results (DEMO_STRATEGY.md §7) |
| Hybrid ready | Results re-rank once (240ms move); mode 「混合檢索：語意＋關鍵字」 | Announce "結果已依語意更新" politely to screen readers |
| Evidence strong | Evidence panel (來源摘錄) appears in the side column | Only permitted, ingested sources; 2–4 sentences; ≥ 2 sources when available |
| Evidence weak | Insufficient-evidence state replaces the list (SearchStates panel 2) | No padding with weak results; show related concepts |
| Restricted items | Stub rows only for signed-in personas; nothing for guests | Stub has no excerpt, no signals, no evidence use (SearchStates panel 3) |
| Model failed | Mode 「關鍵字＋概念（語意模型無法載入）」 and an info line in Settings | Search keeps working |
| Errors | Red banner with what to do | e.g. 「無法載入資料檔。請重新整理頁面。」 |

---

## 3. Home (artboard: Main, 1280 × 1100)

**Purpose:** start a search in one move, and show the three pillars (search, atlas, repository) without becoming a dashboard.

**Layout (1280):**
```
TopBar (quick search hidden)
┌ container 1200 ─────────────────────────────────────────────────────────────┐
│ ↕ 64                                                                       │
│ [display-xl serif, 2 lines]                       ┌ Atlas panel (516) ─────┐│
│ 找到大葉的知識，／不必先知道它在哪裡。            │ 知識地圖 + 開啟知識地圖  ││
│ body-l lead (max 560)                              │ snake path diagram     ││
│ [SearchField hero, max 640]                        │ legend                 ││
│ ● 語意模型下載中 12%  中英文皆可  36 份資源…       └────────────────────────┘│
│ 試試看 [chip][chip][chip][chip]                                             │
│ ─────────── hairline ──────────────────────────────────────────────────────│
│ 依學院探索 (7 rows)   │ 最近分享 (4 rows)    │ 關於這個示範 + badges + link   │
└────────────────────────────────────────────────────────────────────────────┘
Footer
```

**Component hierarchy:**
- `HomePage`
  - `TopBar`
  - `HeroSection`
    - `h1`
    - `Lead`
    - `SearchField(hero)`
    - `SearchMode`
    - `ResourceStats`
    - `TryChips`
  - `AtlasPreview`
    - `AtlasGraph`: 敘述統計 → 直方圖 → 直方圖等化 ← 色彩模型, and 直方圖等化 — 頻域濾波 ← 傅立葉分析; each node shows the college that teaches it
    - `Legend`
  - `CollegeIndex` (7 `Row`s)
  - `RecentlyShared` (4 `Row`s)
  - `DemoNote`
  - `Footer`

**Navigation:**
- Try-chips run their query on Search.
- Try-chips (zh interface), one per programme, four kinds of search:
  - 照片太暗、對比度低: a problem in your own words (多媒體數位內容).
  - 調整分錄 練習: practice from earlier semesters (會計與資訊管理).
  - MOSFET 臨界電壓推導: a derivation with mathematics (半導體 / 電機).
  - how do diffusion models work: an English question that finds Chinese slides (AI 創新設計).
- The English interface swaps languages (UI_COPY.md `home.try.*`).
- The English chip searches all languages without setting a language filter.
- Atlas nodes link to their Concept pages.
- College rows open Explore at that college.
- Recently shared rows open the Viewer.

**Typography:**
- Headline `display-xl` (44/56 serif 600).
- Lead `body-l`.
- Section headings `title-l`.
- Row names `title-s`; meta `body-s`.

**Spacing:**
- Hero top padding `space-16`; hero column gap `space-6`.
- Hero-to-panel gap `space-12`.
- Lower section top padding `space-8`, column gap `space-12`.
- Rows have 44px minimum height.

**Color:**
- Paper page; atlas panel on surface.
- Green only on the go button, ready dot, links, the current node and the seal.
- Amber only in the Demo badge and the synthetic badge.

**Interaction states:**
- Field focus shows a `brand` border with halo.
- Chips hover to `bg-subtle`.
- Rows hover to `ink-25`.
- Graph nodes show a `brand` focus ring and hover border `ink-400`.

**Empty state:** after a reset, 最近分享 shows the seeded original notes. If there were none: 「還沒有新的分享。你可以分享第一份筆記。」 with a 分享筆記 link.

**Loading:**
- Before the data loads, the hero renders immediately.
- Lower lists show 4-row skeletons.
- The mode line shows the model status.

**Responsive:**
- lg: the atlas panel drops below the hero when its width is under 516.
- md: the lower three columns stack.
- Phone (MobileHome): headline 30/40; hero field 52px; horizontal chip scroller; college list (4 + "全部"); bottom tab bar. The atlas preview is hidden on phones and reached from the 探索 tab.

**Acceptance:**
- At 1280 × 720, the headline, field, mode line and try-chips are above the fold.
- The field is focusable with `/`.
- Every chip and row is keyboard reachable.

---

## 4. Search results (artboards: Search, SearchEN, SearchStates)

**Purpose:** the centerpiece. Find passages across courses, semesters and departments; show why they matched and quote the evidence.

**Layout (1280):**
```
TopBar (quick search hidden)
┌ Query bar (bg-page, hairline bottom) ──────────────────────────────────────┐
│ [SearchField page, max 760]                    ● 混合檢索：語意＋關鍵字     │
│ 理解為 [概念 影像增強 Image enhancement ×] 同時搜尋：影像強化、對比增強、提高對比…  │
│ [學院/系所 ▾][課程 ▾][學期 ▾][類型 ▾][語言 ▾][來源類型 ▾][存取 ▾]           │
└────────────────────────────────────────────────────────────────────────────┘
┌ container ─────────────────────────────────────────────────────────────────┐
│ 5 份資源，15 段符合        [依資源|依段落] 依相關性 ▾ │ 來源摘錄 (EvidencePanel)│
│ ┌ ResultList ────────────────────────────────────┐ │ 影像增強 concept card  │
│ │ ResultItem (selected) … ×4                     │ │ 在這些課程教授 list    │
│ └────────────────────────────────────────────────┘ │                        │
│                [顯示另外 1 份資源]                  │                        │
└────────────────────────────────────────────────────────────────────────────┘
```
Main column max 760; side column max 400; gap `space-8`.

**Component hierarchy:**
- `SearchPage`
  - `QueryBar`
    - `SearchField(page)`
    - `SearchMode`
    - `UnderstandingChips`
    - `FilterBar` → `FacetMenu`
  - `ResultsHeader`
    - `Count` (aria-live)
    - `GroupToggle`
    - `SortMenu`
  - `ResultList`
    - `ResultItem`: `TypeIcon`, `Title`, `ReferenceTag`, `Meta`, `Excerpt` with `mark`, `WhySignals`, `Badges`, `MoreMatches`, `RowActions`
    - `ResultStub`
  - `LoadMore`
  - `SideColumn`
    - `EvidencePanel`
    - `ConceptCard`
    - `TaughtIn`

**Result row anatomy and order (fixed on every screen that lists results):**
1. Type icon (28px tile).
2. Title (`title-m`), which links to the Viewer at the cited unit.
3. Reference tag, top right.
4. Meta: unit or program, semester, language, author or instructor. Icons with gaps, no middle dots.
5. Excerpt (`excerpt` 15/26, ≤ 240 characters, matches highlighted and bold, math rendered). It starts at the sentence with the strongest evidence (query words 1.0, concept aliases 0.6), adds the sentences before it when that sentence is near the end of the unit, and never cuts a `$…$` formula. Latin matches are case-insensitive at word boundaries.
6. Why matched: concepts first, then up to three query words that the concept chips do not already cover, then the meaning meter (4 bars, hybrid mode only) and intent cues. Index bigrams (讓細, 比度) are never shown.
7. English interface only: under a Chinese result, a Key terms row lists entries of the bilingual glossary (R21) that occur in the passage. There is no machine translation.
8. Footer: provenance badge → license → access (if not public) → cross-language badge; "另有 N 處符合" link; row actions on the right (儲存, 引用, 相似).

**Which results are listed (and counted):**
- A resource is listed only when one of its passages can show why it matched: a linked query concept, a curated part of one (頻域濾波 is part of 影像增強), a query word, or, in hybrid mode, similarity ≥ τ. Passages that rank only through bigrams of expanded aliases are not listed (AI_ARCHITECTURE.md §5.2a).
- 「N 份資源，M 段符合」: N is the listed resources; M counts their units whose own text shows a query word or concept alias. This is the same list the Viewer's match bar steps through (R37: 符合 1–9).

**Navigation and keys:**
- `j` / `k` (or ↓ / ↑) move the selection. The selected row gets `jade-50` with an inset `brand` edge.
- Enter opens the Viewer at the cited page.
- `s` saves, `c` copies the citation.
- Clicking a concept chip in "why matched", or the concept card, opens the Concept page.
- The reference tag opens the Viewer at that unit.

**Filters:**
- Chips open a FacetMenu (280px) with a search box, groups (by college), checkboxes and counts computed over permitted results only.
- Active chips show their value in mint, with × to clear. "清除篩選" appears when any filter is active.
- Filters detected from the query (language, semester) appear **only** as active filter chips, with the note 「已依你的問題設定語言篩選」. They are not duplicated as understanding chips.

**Evidence panel (來源摘錄):**
- 2–4 sentences, each quoted verbatim, in quotation marks, with a cite marker.
- A numbered source list with reference tags; hovering a marker highlights its source row.
- The note under the title always says 「擷取自 N 份來源的原文，非 AI 生成」.
- Hidden when evidence is insufficient.
- In the English interface, sentences stay in their source language, with a key-terms table beside them (SearchEN). There is no machine translation in the competition build.

**Typography:**
- Query text 16px; chips 13px; count `body`.
- Result titles `title-m`; meta `body-s`; excerpts `excerpt`; signals 12px.
- Evidence items 14/24.

**Spacing:**
- Query bar padding 20/16; rows within it gap 12.
- Result row padding 18 20 16; row body indented 38px to align under the title.
- Panels pad 16–20.

**Color:**
- Highlights `highlight-100`.
- Selected row `jade-50` with a 2px `brand` inset.
- Concept chips mint; signals `ink-100`.
- Badges per DESIGN_SYSTEM.md.
- Restricted stub uses a rust notice.

**Interaction states:**
- Row hover `ink-25`; row actions appear on hover and focus (always shown on touch).
- Cite markers hover to mint.
- Filter menu items hover `bg-subtle`.

**Empty, loading and edge states (SearchStates):**
- **Loading:** first row real, then skeleton rows, with the mode at `loading` and %.
- **Insufficient evidence:** EmptyState with 「瀏覽全部資源」 and 「分享相關的筆記」. Related concepts appear only when some passages scored below the gate (the concepts linked to the best three, at most two). Q20 「quantum tunneling in MRAM」 has none, so the artboard shows none.
- **No results after filters:** 「沒有符合這些篩選的資源。」 with 清除篩選 and the list of active filters.
- **Restricted:** stub for signed-in users; nothing for guests.
- **Browse mode** (empty `q`): the understanding row is hidden; the count reads 「全部 36 份資源」; sort defaults to 依學期 (newest first); the evidence panel is replaced by 「熱門概念」 chips.

**Responsive:**
- lg: the side column narrows to 280.
- md: the side column moves above the list as a collapsible 來源摘錄 (first sentence + 展開).
- Phone (MobileSearch):
  - Back + compact field at top.
  - Chips scroll horizontally.
  - 「篩選」 opens a bottom sheet.
  - Evidence is collapsed.
  - Results are compact: title, reference tag + semester, three-line excerpt, badges.
  - Bottom tab bar.

**Acceptance:**
- The main query (Q24) shows R37 投影片 3, R31 第 4 頁 and R30 投影片 6 first in keyword + concept mode, and R37 投影片 2, R31 第 4 頁, R30 投影片 6 once re-ranked in hybrid mode (DEMO_STRATEGY.md §7.7), with verbatim excerpts.
- Q01–Q04 and the other regression queries in EVALUATION_PLAN.md keep their expected results.
- Facet counts never include restricted items for personas without access.
- The count and mode changes are announced.
- At 1280 × 720 the first result is fully visible.

---

## 5. Resource viewer (artboard: Viewer; phone: MobileViewer)

**Purpose:** read the evidence in context, at the exact slide or page, with rights and provenance visible.

**Layout (1280):**
```
TopBar
Context bar (jade-50, jade-200 bottom): [← 返回搜尋結果] 搜尋「…」在這份文件有 3 處符合 … 符合 1 / 3 [↑][↓]
Demo banner (amber, full width; synthetic and simulated only)
Header: breadcrumbs / display-l title / meta + badges            [儲存到收藏][引用][⋯]
┌ rail 168 ┐┌ canvas (flex) ─────────────────────┐┌ info panel 320 ───────────┐
│ 1 課程目標 ││ SlideCanvas 16:9 (or PageSheet)    ││ Tabs: 資訊 | 來源與授權 | 相關 │
│ …         ││  highlighted current match          ││ 為何符合 signals          │
│ 9 ● (cur) ││                                     ││ metadata dl               │
│ …         │└────────────────────────────────────┘│ 本資源的概念 (ink chips)   │
│           │ controls: ‹ 9/14 ›  − 100% +  [在這份文件中搜尋]  全螢幕 │        │
│           │ Citation box 引用這張投影片 [複製]   │                           │
└───────────┘                                       └───────────────────────────┘
```

**Component hierarchy:**
- `ViewerPage`
  - `TopBar`
  - `MatchContextBar` (only when opened from a search)
  - `Banner(demo)`
  - `ResourceHeader`
    - `Breadcrumbs`
    - `Title`
    - `Meta`
    - `Badges`
    - `Actions`
  - `PageRail` (items with match dots)
  - `DocumentStage`
    - `SlideCanvas` or `PageSheet`
    - `ViewerControls`
    - `CitationBox`
  - `InfoPanel`
    - `Tabs`
    - `WhyMatched`
    - `MetadataList` (each field can show `verified`, `curated`, `confirmed` or `ai_suggested` status)
    - `ConceptChips`
    - `Related`

**Navigation:**
- ← and → (or PageUp / PageDown) change the slide.
- `n` and `N` step through matches.
- Rail items jump to a slide.
- Deep link `#/r/R37?p=3&q=…` opens at slide 3 with the first match current. The artboard shows the next state: the user has moved to slide 8 (符合 6 / 9), the before-and-after figure.
- Breadcrumbs go to Explore and Course; concept chips go to Concept.
- 返回搜尋結果 restores the search with its scroll position and selection.

**Typography:**
- Title `display-l`.
- Slide title 22/30 600; slide body 16/28.
- Note sheet `body-l`.
- Rail `body-s`; metadata `body-s` in a two-column dl.

**Spacing:**
- Zones gap `space-6`.
- Slide padding 34 44 28.
- Info panel padding 16–20; dl rows 8px with hairlines.

**Color:**
- Current match `highlight-300`; other matches `highlight-100`.
- Rail current item mint; match dots `highlight-300` with an amber ring.
- Context bar `jade-50`.
- Banner amber.

**Interaction states:**
- Slide transitions without animation (instant), except the single highlighter sweep on open.
- Zoom 50–200% in 25% steps.
- In-document search highlights all hits and shows the count.

**Restricted and link-only variants:**
- **Course-restricted, not enrolled:** the header shows; the canvas area is replaced by a rust banner 「此資源僅限「電子學(一)」修課學生閱讀（示範）」 and 申請閱讀（模擬）. No text, no rail.
- **Link-only record** (OpenStax, textbooks): the header shows; the canvas is replaced by a record card with the bibliographic fields, the required attribution line, and links to 開啟 OpenStax or 在大葉圖書館查詢. No excerpt anywhere.

**Empty and loading:**
- Before content loads, show a slide-shaped skeleton.
- A missing page shows 「找不到第 N 頁，這份文件共 14 頁」 with a link to page 1.

**Responsive:**
- lg: the info panel becomes a drawer (資訊 button).
- md: the rail becomes a horizontal strip of slide numbers above the canvas.
- Phone (MobileViewer):
  - Top bar with back, title and an ⓘ button.
  - Match strip.
  - Compact demo banner.
  - Full-width slide; swipe and pinch.
  - Bottom sheet peek with badges, signals, and 儲存 / 引用.

**Acceptance:**
- Opening the main query's top result lands on R37 slide 3, with the highlight in view. Slide 8's figure (an image file in the resource) renders inside the slide canvas: the slide text drops to 14/22 and the image scales to the height left under it (`object-fit: contain`). The figure note from the source becomes the caption under the slide: 「圖：等化前後的影像與直方圖（以 OpenCV equalizeHist 計算）」.
- The demo banner names the course record's own source (`viewer.banner.source`): 教育部大學選才 for ColleGo courses, the 113-intake curriculum file for 數位影像處理.
- The citation copies exactly what is shown.
- License and provenance are visible without scrolling at 1280 × 720 (header badges).

---

## 6. Explorer (artboard: Explore)

**Purpose:** browse DYU's real structure (7 colleges, 39 units, 6 non-college units) and see where demo coverage exists.

**Artboard content:** 管理學院 › 會計與資訊管理學系, the demo persona's department. The ten unit names follow the DYU academic-unit overview (checked 2026-12-09/10). The course table is computed from the corpus (`eval/artdata.json` → `exploreAIM`): 6 courses, 5 with resources, 7 resources, 10 concepts.

**Layout:** Miller columns inside one bordered panel:

| Column | Width | Content |
| --- | --- | --- |
| Colleges | 236 | List with unit counts |
| Units | 272 | Units of the selected college, with type and demo coverage |
| Detail | flex | The selected unit |

The detail column has:
- Header: official badge, type, `display-l` name, English working name, source line.
- A fact sentence (courses, resources, concepts).
- Actions: 搜尋這個學程的資源, 查看課程概念覆蓋.
- A course table: 課程, 年級, 示範資源, 涵蓋概念.
- A note on year provenance.
- A row for the shared program glossary.

**Component hierarchy:**
- `ExplorePage`
  - `PageHeader` with `FilterInput`
  - `MillerColumns`
    - `CollegeList`
    - `UnitList`
    - `UnitDetail`
      - `Badges`
      - `Title`
      - `SourceLine`
      - `Facts`
      - `Actions`
      - `CourseTable` (`nv-table`)
      - `SharedResources`

**Navigation:**
- Arrow keys move within a column; → moves into the next column.
- Selections are kept in the URL.
- Course names open Course pages.
- Units without demo resources still open, with the empty state 「這個系所還沒有示範資源。」 and a 分享筆記 action.

**Typography:**
- Page title `display-m`; unit title `display-l`.
- Lists `body`; table 13/20; table headers 12/16 600.

**Spacing:** column padding 12/8; list rows 40px; detail padding 24.

**Color:**
- The selected college and unit are mint with `jade-800` text.
- Zero-resource counts use `text-tertiary`.
- Official badge in green.

**States:**
- The filter input narrows all columns as you type and shows "沒有符合的系所或課程" when empty.
- Loading shows list skeletons.

**Responsive:**
- md: two-step drill-down (colleges and units as a list, then the detail page).
- Phone: a single list per level with back navigation; the table becomes stacked rows (課程 name, then a line with 年級, resources and concepts).

**Acceptance:**
- All 45 units are listed, with names exactly as the overview gives them.
- Every course row has its source in the detail header or tooltip.

---

## 7. Course page (artboard: Course)

**Header:**
- Breadcrumbs.
- `display-l` course name and English working name.
- Meta: unit, year from the course map, official badge.
- Source line from the course record: 「課名與年級：教育部大學選才 ColleGo 042083（2026-10-29 更新）」 for ColleGo courses, 「課名：多媒體數位內容學程 113 學年課程規劃（mdc.dyu.edu.tw）」 for 數位影像處理 (the artboard). Year shows 「年級：來源未標示」 when the source gives none.
- Actions: 搜尋這門課的資源 (primary), 分享這門課的筆記.

**Tabs:** 總覽 · 資源 n · 概念 n · 課程關係 n. The tab is kept in the URL.

**Overview tab:**
- Main column: 依學期排列的資源, a semester timeline (rail on the left, newest first; each entry has type, title, info line and badges), then an info banner explaining that offerings are simulated.
- Side column:
  - 這門課涵蓋的概念: ink chips with 「由作者依課名整理，尚未核對課綱。」
  - 課程關係: the official sequence first (green line legend, solid row) with 「依年級順序排列，並非課綱明訂的先修規定。」, or, when the source gives no year or order, 「來源沒有列出這門課的年級或前後順序，所以這裡不顯示官方順序。」; then AI-inferred related courses (pencil dashed rows, 「共同概念 n 個：…」 naming the shared concepts) with 「依兩門課整理出的共同概念推論，不是先修規定。」. The artboard shows 數位影像處理: no official order; 統計學(一) (直方圖) and 色彩學 (色彩模型).

**Other tabs:**
- 資源 is the same list with filters (type, semester, language).
- 概念 is a list of concept rows with resource counts.
- 課程關係 is a full list of edges with their provenance.

**Empty state:** 「這門課還沒有示範資源。」 with 分享筆記 and 搜尋相關概念.

**Responsive:** the side column stacks under the timeline at md. Phone: tabs scroll horizontally.

**Acceptance:**
- No instructor or offering is presented as real.
- Every relation shows its provenance (official, curated or AI).

---

## 8. Concept Atlas (artboard: Concept)

**Purpose:** show what a concept needs, what it leads to, and where it is taught. This is the Atlas pillar.

**Header:**
- Breadcrumbs: 知識地圖 › domain › concept.
- `display-l` zh label, en label and symbol (KaTeX).
- Definition in `body-l`.
- Alias tokens.
- Provenance line, e.g. 「定義由作者撰寫，入門概念，領域：影像處理」.
- Actions: 搜尋這個概念 (primary), 儲存.

**Main column:**
- `ConceptGraph` panel: title 概念關係, depth toggle, the diagram and the legend.
  - 1 層 shows only the direct relations of the current concept. For 直方圖等化 these are 直方圖, 色彩模型, 影像增強, 頻域濾波, and the AI-inferred Python 資料處理.
  - 2 層 adds the next step on each side (敘述統計 before 直方圖; 傅立葉分析 before 頻域濾波), in the same styling. It is the default on desktop and is what the artboard shows. Below `bp-lg` the default is 1 層.
  - Every node shows the college of the course that teaches it. That is how the graph tells the cross-college story without narration.
- `SelectedRelation` card for an AI edge:
  - Pencil styling.
  - Score and evidence count, computed by `relate.ts` in the build. Until then the card says so (`relation.ai.pending`) instead of showing numbers: in the demo corpus no passage mentions both 直方圖等化 and Python 資料處理 before R38 is approved.
  - Actions 查看依據 and 回報錯誤.
  - The note 「審核人員確認後才會改為實線。」

**Graph layout:** fixed slots, implemented without a graph library (D-47):

| Slot | Contents |
| --- | --- |
| Left | Prerequisites, in chain order from left to right (second step further left) |
| Centre | The current concept (2px `brand`, `jade-50`) |
| Right | Extensions |
| Above | Parent (part-of, labelled 屬於) |
| Below | Further extensions |

- Edges are straight segments with heads: ink solid for curated, pencil dashed for AI-inferred.
- Cards are 148 × 60, with gaps of 48–72.

**Side column:**
- 學習路徑: a numbered sequence, each step with its courses; the current concept is the last, filled `brand`.
- 相關資源: 4 rows with reference tags.

**Navigation:** nodes link to their concepts; Tab order runs left to right and top to bottom; edges are focusable and open the SelectedRelation card.

**Responsive:** below md, the graph becomes lists (先備概念, 延伸概念, 相關概念) with provenance icons. The path stays.

**Empty state:** a concept with no edges shows 「還沒有整理這個概念的關係。」 and its resources.

**Acceptance:**
- Solid and dashed are never mixed up.
- Every AI edge has a score and evidence in its card.
- The legend is always visible.

---

## 9. Contribution wizard (artboards: Contribute = step 3, ContributeLicense = step 5; phone: MobileContribute)

**Shell:**
- `display-m` 分享筆記 + one-line purpose + simulated badge 「示範：檔案只存在這個瀏覽器」.
- Three zones: vertical `Stepper` (248), step content (flex, max ~560), side panel (280).
- An action bar at the bottom of the content: 上一步 (secondary), primary next.

**Steps:**

| # | Title | Content | Primary action | Blocking rules |
| --- | --- | --- | --- | --- |
| 1 | 上傳 Upload | Drop zone (PDF, MD, TXT; ≤ 10 MB) + 「使用範例檔案」 (R38, 3-page PDF) | 擷取內容 | File type and size; scanned PDFs show the error banner |
| 2 | 擷取內容 Extract | Pages with extracted text; character count; formula count for Markdown and text only (`$…$`). PDFs show `extract.mathWarning` when math-like fragments appear, because typeset math does not survive extraction (DEMO_STRATEGY.md §7.6) | 下一步 | No text → cannot continue |
| 3 | 建議標籤 Suggested tags | Concept chips (pencil to ink), course radios (suggested by shared concepts, in pencil), type and language (pencil fields), extracted-text preview on the side | 確認並繼續 | At least one concept and a course confirmed |
| 4 | 確認資訊 Confirm details | Title (suggested from the first heading, pencil until edited or accepted), semester (select, no AI), description (optional) | 下一步 | Title and semester required |
| 5 | 授權與分享 License and sharing | Four license cards, **none preselected**; display name; three attestations; withdrawal note; summary on the side | 下一步：檢查並送出 | A license chosen and all attestations ticked; the disabled reason is shown next to the button |
| 6 | 檢查並送出 Check and submit | Duplicate panel (most similar passages with similarity bars; ≥ 0.92 flagged as a possible duplicate), integrity flags (exam keywords), full summary | 送出審核 | None (flags inform the reviewer) |
| Done | 已送出審核 | Status timeline (已送出 → 審核中 → 可被搜尋), links to My Space and Search | — | — |

The chips state their reason:
- **Dictionary matches** show the evidence: 「依別名比對・出現 3 次」.
- **Embedding matches** (D-78, built): only when the semantic model is ready. The pages are split into paragraph-sized
  segments, embedded in the worker, and compared with the concept vectors; up to three concepts at or above the
  calibrated floor are added as pencil chips with 「依語意：第 p 頁相似度 s」 (jade text, set apart from the pencil-coloured
  dictionary evidence). A status line under the chips says what is happening: comparing, the model's note that
  suggestions by meaning can be wrong, none close enough, loading, failed, or (model off) an offer
  「啟用語意搜尋（約 135 MB）」 that uses the same consent as elsewhere. Chips wrap below 560 px. Review shows
  「詞表：…」 and 「依語意：…」 on separate lines.
- **Type** shows 「AI 建議・示意」 on the artboard; the build shows its classifier's basis. **Language** shows its basis: 「依字元比例判斷：中文字 61%」 for R38 (code blocks excluded).
- **Course suggestions** show shared concepts: 「共同概念 4 個」.

In the demo, 陳同學 keeps four concepts, removes two, and picks 人工智慧與Python over the top suggestion 數位影像處理. The counts come from R38's text (DEMO_STRATEGY.md §4).

**Ink and pencil behavior:**
- Accepting a chip animates its dashed border to solid ink with a check.
- Rejecting removes it.
- 「全部接受」 is available for concept chips only.

**Copy rules:**
- The step 3 header line says 授權、可見範圍與原創聲明在第 5 步由你決定.
- License cards say who can see the note.

**Responsive:** the stepper collapses into a header 「步驟 3 / 6」 with a progress bar from md down. Phone: one step per screen, fixed bottom bar with large buttons (44px).

**Acceptance:**
- No license or access value is ever pre-filled.
- Submit is impossible without all attestations.
- The approved note appears in search results after review: R38 ranks first for Q23 and second for the main query. Q22 (R35) stays as a regression test.

---

## 10. Reviewer dashboard (artboard: Review)

**Purpose:** human governance: verify AI suggestions, rights and integrity before anything becomes searchable.

**Layout:**
- Header: `display-m` 審核投稿, the note 「學生投稿在核准前不會出現在搜尋結果。審核人員身分為模擬。」, and tabs 待審核 n, 已核准, 已退回, 檢舉.
- Body: queue (340) | detail panel (flex).

**Queue item:**
- Title, contributor（虛構）, course and relative time.
- Chips: highest similarity, license, and integrity flags (red, with ⚠ and words, e.g. 含考題關鍵字：期中考、解答).
- The selected item is mint with an inset `brand` edge.

**Detail panel:**
- Header: title, meta, status badge.
- Left: content preview (page sheet with page tabs) and the attestation summary.
- Right:
  - 描述資料: a table with 欄位, 學生確認的值 and AI 建議 (pencil, with confidence; 「不提供：由學生決定」 for license).
  - 相似內容檢查: a table with passage, location, similarity bar and judgement, plus the 0.92 rule. On the artboard the values are a TF-IDF placeholder computed by `harness/artdata.mjs` (R31 第 1 頁 0.24, R37 投影片 1 0.21, R30 投影片 6 0.17) and say 示意 (`review.similar.placeholder`); the build replaces them with embedding cosine.
  - 審核清單: six checkboxes.
- Decision bar (`ink-25`):
  - 退回 (danger) with a reason select (required when rejecting).
  - 「核准後會立即加入索引，可被搜尋」.
  - 核准並加入索引 (primary). It needs all checklist items ticked; the count is shown.

**Keys:** `j` / `k` move in the queue; `a` approves when enabled; `r` focuses the reject reason.

**States:**
- **Empty queue:** 「目前沒有待審核的投稿。」
- **After approval:** toast 「已核准並加入索引」; the item moves to 已核准; the search index updates.
- **Rejection:** the contributor sees the reason in My Space.

**Seed data (D-49):**
- R38, 陳同學's note (from S5 in the demo; 人工智慧與Python, College of Management).
- One flagged sample, 「期中考古題整理」 by 王同學（虛構）, so the integrity flag is visible. It contains only synthetic review topics plus the trigger words, and is never approved in the demo script.

**Responsive:** desktop-first. Below lg the queue becomes a dropdown above the detail. Phones show a notice 「請在電腦上審核」 with the queue list read-only.

---

## 11. My Space (artboard: MySpace)

**Layout:** a Notion-like three-column layout:
- Left nav (236): 收藏 (collections with counts or due dates, + 新增收藏), 搜尋紀錄, 我的投稿 (count), and the note 「收藏只存在這個瀏覽器（示範）」.
- Demo persona: 陳同學（虛構）. Seeded collections are in UI_COPY.md §10. The open collection 「期末專題：照片前處理」 holds the passages from the main story (R37 投影片 8, R31 第 4 頁, R30 投影片 6, R34 投影片 6), and her submission R38 shows 審核中.
- Main column: the collection page.
  - `display-m` title.
  - Meta: due date, item count, 只有你看得到.
  - Actions: 編輯, 變更到期日.
  - 待辦 panel: progress bar, checklist (done items struck through, `text-tertiary`), 新增待辦.
  - 收藏的段落 panel: rows with type icon, title, course and semester, reference tag, remove button, and the user's note in an `ink-50` box (or 「加上筆記」).
- Right column:
  - 我的投稿 card: title, course and license, status steps (已送出 ✓ → 審核中 ● → 可被搜尋), 撤回投稿.
  - 最近的搜尋 list.

**Organizer scope (D-25):** collections with an optional due date and checklist only. There are no assignment-submission features or claims.

**States:**
- **No collections:** 「從搜尋結果按「儲存」，把段落收進這裡。」 with 前往搜尋.
- **Empty collection:** an invitation to add from search.
- **Overdue:** the due date shows in red with 「已過期」, and nothing else changes.

**Responsive:** at md the left nav becomes a top selector. Phone: the collections list and collection page are separate screens; the right column moves under the main column.

---

## 12. Curriculum coverage, Insights (artboard: Insights, coordinator only)

**Purpose:** administration value. Show how demo materials are distributed across courses and concepts, and where the gaps are, **without efficiency claims**.

**Layout:**
- Header: `display-m` 課程概念覆蓋 + explanation; filter chips (範圍, 學期, 存取).
- Demo banner (amber): 「依示範資料計算。這張表只呈現教材分布，不代表教學品質或行政效率……」.
- Main column: two `nv-table`s. Rows are concepts and columns are courses.
  - **Table 1, 資料、影像與統計（跨學院）:** 統計學(一), 人工智慧與Python, 色彩學, 數位影像處理, 工程數學 (three colleges).
  - **Table 2, 半導體元件:** six engineering courses.
- The coordinator persona is university-wide (simulated 教務處 role, D-62).
- Side column: 有對應但沒有資源的概念, and 尚無示範資源的課程.

**Cells:**

| Cell | Look |
| --- | --- |
| Count ≥ 1 | Count on a mint scale (1 `jade-100`, 2 `jade-200`, ≥ 3 `jade-300`), text `ink-900` |
| `0` with a mapping | Rust number on white with an `ink-200` border |
| Found in a course's materials but not in the course map | Count on white with a dotted `ink-500` border (「教材中出現，未列入課程對應」). Not pencil: this is alias matching, not AI inference |
| No mapping | — |

The legend is under the tables. Cells are focusable; activating one lists its resources in a popover with links.

**Data rules:**
- Counts include only resources the coordinator persona may see (public and DYU-internal). A note under the tables says so (`cov.permissionNote`), and a course whose only resources are course-restricted is listed under 尚無示範資源的課程 with 「另有 n 份修課限定資源，不計入」 (電子學(一) in the demo).
- Pending submissions are not counted. They are mentioned in the gaps list.

**Responsive:** the tables scroll horizontally inside their box below lg; the first column stays fixed. Phones show a notice 「請在電腦上查看完整表格」 and the gaps lists.

---

## 13. Settings (artboard: Settings) and About (artboard: About)

### Settings
- **Layout:** a left section index (語言, 示範身分, 語意搜尋, AI 說明, 資料與隱私, 無障礙) and a stack of section panels (max 760). Each row has a label, a hint and a control.

| Section | Controls |
| --- | --- |
| 語言 | Interface 中文 / English segmented control; result-language preference select |
| 示範身分 | Seven radio rows (fictional, with roles); 重設示範資料 (danger, confirms first) |
| 語意搜尋 | Model status card (ready, loading %, failed) with 重新下載 and 清除快取; switch 「只用關鍵字＋概念」 |
| AI 說明 | Disabled switch, labelled 「此示範版本未啟用」 (D-55) |
| 資料與隱私 | Clear history; clear collections. Both confirm. |
| 無障礙 | Reduce motion (follows the system); text size 標準 / 大 (scales the root by 112.5%) |

### About
- **Layout:** an editorial single column (max 820) with a side panel of demo facts, and the amber banner "amber means demo".
- **Content:**
  1. Wordmark.
  2. `display-l` title.
  3. Lead paragraph (prototype, not an official service).
  4. Table 哪些是真的，哪些是模擬的: 11 rows with 真實運作, 模擬 or 未啟用 badges.
  5. 搜尋怎麼運作: a five-step flex row with chevrons.
  6. 資料來源與授權.
  7. 隱私.
  8. 參賽者 / Participant: name, department and university (individual entry; no student ID on the site).
- The Demo badge in the top bar always links here.

---

## 14. Mobile patterns (artboards: MobileHome, MobileSearch, MobileViewer, MobileContribute; 390 × 844)

**Chrome:**
- Top bar 52px: seal, name, Demo badge, avatar.
- Bottom `TabBar` (56px + safe area): 搜尋, 探索, 分享, 我的. It is hidden in the viewer and the wizard.

**Touch:** minimum target 44px; primary actions full width or flex in a fixed bottom bar.

**Patterns:**

| Pattern | Use |
| --- | --- |
| Horizontal chip scrollers | Try-chips, understanding chips |
| Bottom sheets | Filters, viewer info, facet menus |
| Collapsible evidence | Search |
| Full-screen viewer | Swipe between slides; pinch to zoom |
| One step per screen | Wizard, with a progress bar |

**Typography:** headline 30/40 serif; body 14/22; excerpts 14/22 (three lines, then "…").

**Not on phones:**
- The concept graph becomes lists.
- Review and Insights show read-only notices.

---

## 15. Cross-screen consistency rules

1. **Badge order:** provenance → license → access → language or cross-language.
2. **Reference tags** always sit top-right of a result, and on the right of rows in lists.
3. **Row actions order:** 儲存, 引用, 相似 (results); remove is always the last icon.
4. **The demo banner** sits directly under the context bar (viewer) or the page header (coverage), full width, never dismissible.
5. **Titles:** serif only for page-level titles; never for panel or section titles.
6. **Mint** means "selected or current" everywhere; never decoration.
7. **Dashed borders** mean AI everywhere (except the simulated-integration badge, which uses an amber dashed outline).
8. **People:** fictional names always end in （虛構）; synthetic instructors are 示範教師 A.
9. **Numbers:** tabular figures; semesters `114-1`; counts with units (7 份資源, 12 段符合).
10. **Every screen** keeps search one key away (`/`).

---

## 16. Screen inventory and priorities

| Screen | Priority (MVP_SCOPE) | Interactive in the build |
| --- | --- | --- |
| Home, Search (+ states), Viewer, Explore, Course, Concept, Contribute (6 steps), Review, About | P0 | Fully |
| Evidence panel (extractive) | **P0** (raised from P1, D-43) | Fully |
| English interface for every screen | **P0** (raised from P1, D-44) | Fully |
| My Space (collections + checklist), Insights, Settings | P1 | Fully if on schedule; otherwise static pages with real data |
| Phone layouts | P1 | Responsive CSS for Home, Search, Viewer and Contribute first |
| Command palette (grouped suggestions) | P1 | Concepts and courses from aliases. P0-01 needs only that `/`, Ctrl K and the quick-search trigger reach search. |
| Global atlas map, compare sources, report flow | P2 | Not designed beyond notes |
