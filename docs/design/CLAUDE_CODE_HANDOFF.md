# Claude Code Handoff: building the Phase 4 design

Status: Phase 4 · Date: 2026-12-12 · Deadline: Fri 18 Dec 2026, 23:00 Taiwan time (22:00 Bangkok)

**For:** Claude Code and the author (individual entry).

**What this covers:**
- How to turn the Phase 4 design into the React app planned in IMPLEMENTATION_PLAN.md.
- The stack, data model and governance rules from Phase 3 stay as they are, except where §2 says otherwise.

---

## 1. Read order and sources of truth

**Read in this order before the first session:**
1. `docs/PROJECT_STATE.md`: decisions, scope, IDs.
2. `docs/MVP_SCOPE.md`: P0/P1 features and the definition of done.
3. This file.
4. `docs/design/DEMO_STRATEGY.md`: which demonstration, why, and what was tested. Keyword + concept mode: tested (§7.5). Hybrid mode: tested in Node on 11 Dec (§7.4), then in the browser build in headless Chrome against a local production build (§7.7). Browser validation is done in headless Chrome and on the deployed site in Chrome; still pending: real phones, Safari and Firefox. **Build status:** every P0 screen and P1 Collections, Insights and Settings are built and checked against UI_SPEC (D-73; submission preparation and final QA: D-74, D-75, `docs/FINAL_QA_REPORT.md`; PROJECT_STATE.md, build status table); work from the repository, not from this handoff's schedule. Checks: `npm test`, `npm run eval:hybrid`, `npm run test:e2e` (add `-- --hybrid`), `npm run test:routes`, `node scripts/ui-check.mjs`, `node scripts/browser-test.mjs`.
5. `docs/design/UI_SPEC.md`: read the section for each screen before building it.
6. `docs/design/DESIGN_SYSTEM.md`: tokens, components, states.
7. `docs/design/UI_COPY.md`: every visible string, in both languages.
8. As needed:
   - AI_ARCHITECTURE.md §5–6 (search and source excerpts).
   - DATA_SCHEMA.md.
   - GOVERNANCE.md §5 (permissions) and §10 (notices).
   - `harness/search.mjs`: the tested reference implementation of the search pipeline. Port it rather than rewriting from the prose.

**When sources disagree:**
1. UI_COPY.md wins for words.
2. UI_SPEC.md wins for behavior and layout.
3. DESIGN_SYSTEM.md and `src/styles/` win for visual values.
4. The screenshots in `docs/design/screens/` show the intended result.
5. The live canvas is the author's reference: https://claude.ai/artifact/538oU3TQJztk7YDiD16joY (Claude Code cannot open it).

Record any conflict you resolve in PROJECT_STATE.md §3 as a new `D-xx` row.

**Where the Phase 4 files go in the repository:**
```
docs/
├─ PROJECT_STATE.md … EVALUATION_PLAN.md      # Phase 3 pack, updated in Phase 4
└─ design/
   ├─ CLAUDE_CODE_HANDOFF.md  UI_SPEC.md  UI_COPY.md  DESIGN_SYSTEM.md
   ├─ screens/01-Main.png … 19-MobileContribute.png   # reference renders, 1280 or 390 wide
   ├─ assets/favicon.svg  seal.svg                     # 知 seal as outlines (from Noto Serif TC, OFL)
   └─ tokens/tokens.json  tokens.css  tailwind-theme.css  components.css  # design tokens and component CSS
src/styles/
   tokens.css  components.css  tailwind-theme.css   # copied from docs/design/tokens/ (keep them identical)
   index.css                                        # §3.3
public/favicon.svg                                     # copy of docs/design/assets/favicon.svg
content/                                               # the demo dataset: resources/, submissions/, atlas/, personas.json,
                                                       # figures/, samples/R38.pdf, samples/R35.pdf (drafted; needs human review)
harness/  eval/                                        # reference search implementation, test queries, verified results
```

**Keep these out of the submission ZIP:** `docs/design/screens/`, `docs/design/assets/` and `docs/design/tokens/` (≈ 4.5 MB; the token files already live in `src/styles/`). Leave them off `package-zip.ts`'s allow-list. All Markdown in `docs/` together is ≈ 0.35 MB, about 0.15 MB once zipped.

---

## 2. Decisions that change the code

| Decision | What it means for the build |
| --- | --- |
| **D-44** Complete English interface (P0) | Every visible string goes through `t()`. Both dictionaries are complete. A test fails on missing or extra keys. |
| **D-43** Source excerpts on the results page (P0) | The extractive mode of AI_ARCHITECTURE.md §6 runs on every search and fills the 來源摘錄 panel. There is no "Ask" button. |
| **D-55** LLM disabled in the competition build | Do **not** build `server/llm-proxy.mjs`, `src/llm/` or the citation guard now. Settings shows a disabled switch; About shows "未啟用 / Not enabled". No API keys and no `.env.local`. |
| **D-54** Public static deployment | Hash routing (already planned). Nothing secret anywhere. Read Vite's `base` from a build-time variable (e.g. `VITE_BASE`, default `./`) so GitHub Pages sub-paths work. |
| **D-40** Fonts from Google Fonts at runtime | One `<link>` in `index.html` (§3.2). Nothing bundled. Layouts must survive system fallback fonts. |
| **D-47** Concept graph without React Flow | Use the fixed-slot layout in §4.4. Do not install `@xyflow/react` unless P2-06 (global map) is started. |
| **D-56** Radix primitives with the design-system CSS | Use `@radix-ui/react-*` for behavior (dialog, popover, menu, tabs, switch, radio, checkbox, tooltip) and the `nv-` classes for looks. Do not add shadcn/ui's pre-styled components: they bring a second set of tokens. |
| **D-50** Video at a 1280 × 720 viewport, 100% zoom | 1280 is the reference layout. Check every screen there first. |
| **D-49** Seeded flagged submission | Demo reset creates `SUB-SEED-01` 「期中考古題整理」 by P-WANG, pending, flagged `exam_keywords` (DEMO_DATA_SPEC.md §8). |
| **D-57** New main demonstration | Default persona P-CHEN. Main query, viewer, atlas, contribution sample and collections follow DEMO_STRATEGY.md §4. |
| **D-58** Content additions | Ingest R37 (with its figure image) and the two sample PDFs: R38 for the demo, R35 for regression. Add concepts K-HIST and K-ENHANCE, and provenance `bibliographic`. |
| **D-63** Search refinements | Port `harness/search.mjs`: function-bigram filter, plural and hyphen-insensitive alias matching, record length floor, derivation cue terms, word-level gate and excerpt scoring, the listing rule, word-level why-signals and `unit_scope` for programme-wide resources (AI_ARCHITECTURE.md §5.2a). |
| **D-64** PDF text normalization | Run NFC, then NFKC on U+2E80–U+2FDF and U+F900–U+FAFF, on every extracted PDF page before indexing or display. Never run NFKC on the whole text. |
| **D-65** Formats | MVP ingests Markdown or text (build time) and born-digital PDF (uploads). PPTX, DOCX, binary PPT and scanned PDF show a clear "not supported yet" message. |
| **D-67** Listing rule; coverage permissions | List a resource only when a passage can show why it matched; count M with the viewer's match rule; why-signals show words, not bigrams. Insights counts only resources the coordinator may read (R14 is not counted). Rule 8c, UI_SPEC §4 and §12. |

---

## 3. Setup

### 3.1 Packages
**Runtime:**
- `react`, `react-dom`, `react-router-dom` (`HashRouter`), `zustand`, `idb-keyval`.
- `react-markdown`, `remark-math`, `rehype-katex`, `katex`.
- `lucide-react`.
- `@radix-ui/react-dialog`, `react-popover`, `react-dropdown-menu`, `react-tabs`, `react-switch`, `react-radio-group`, `react-checkbox`, `react-tooltip`.
- `pdfjs-dist`, `@huggingface/transformers`, `zod`.

**Dev:**
- `vite`, `@vitejs/plugin-react`, `typescript`.
- `tailwindcss@4`, `@tailwindcss/vite`.
- `vitest`, `tsx`, `gray-matter`.

**Optional dev, for visual QA:** `@playwright/test`, `@axe-core/playwright`. They download browsers, so install them only if the author agrees.

**Not in the competition build:** `@xyflow/react`, any LLM SDK, any toast or command-palette library. The palette is a Radix Dialog with a list; toasts are one `aria-live` region.

### 3.2 `index.html`
```html
<!doctype html>
<html lang="zh-Hant-TW" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>大葉知識導航 DYU Knowledge Navigator</title>
  <meta name="description" content="學生競賽原型：用概念搜尋大葉大學的課程教材與學生筆記。非大葉大學官方服務。">
  <meta name="theme-color" content="#F7F9F8">
  <link rel="icon" href="./favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@600;700&display=swap">
</head>
<body class="nv">
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>
```
- Set `document.documentElement.lang` to `zh-Hant-TW` or `en` whenever the interface language changes.
- Passages carry their own `lang` attribute (`zh-Hant` or `en`).

### 3.3 Styles
`src/styles/index.css`, imported once in `main.tsx` after `katex/dist/katex.min.css`:
```css
@import "tailwindcss";
@import "./tailwind-theme.css";
@import "./tokens.css" layer(base);
@import "./components.css" layer(components);
```
This order was compiled and checked with Tailwind CSS v4.3.

**What each file does:**
- **tokens.css:** the source of truth. It defines CSS variables (colors, spacing, radius, shadows, sizes, z-index, font stacks) and one class per type style: `.display-xl` … `.mono-s`.
- **components.css:** every `nv-` class used on the canvas (buttons, chips, results, evidence, viewer, stepper, tables, switches). Copied from the design system without its remote `@import`s.
- **tailwind-theme.css:** maps the tokens to Tailwind utilities and removes Tailwind's default palette. The result:
  - Utilities: `bg-jade-50`, `text-text-secondary`, `border-border-hairline`, `rounded-md` (8px), `shadow-2`, `font-display`.
  - Spacing: `p-4` = 16px.
  - Breakpoints `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1440.

**Rule of use:**
- Components render `nv-` classes.
- Tailwind utilities do page layout only: grid, flex, gaps, widths, responsive switches.
- Never use raw hex values or Tailwind's default colors (there are none).
- Never use a font size outside the type styles.

### 3.4 Icons and math
**Icons:** import each icon from `lucide-react` by name, using DESIGN_SYSTEM.md §8. Wrap them in `<Icon name size>` so every icon gets:
- `strokeWidth={1.75}`.
- `aria-hidden` unless it carries meaning alone.
- Sizes 14 / 16 / 20.

**Math:**
- Render with `rehype-katex`.
- In the result rows and the evidence panel, convert the `$…$` spans of the passage text in the same way. Never show raw LaTeX to users.
- Set `.katex { font-size: 1.06em }` (already in components.css).

---

## 4. Components (implementation contract)

### 4.1 Files
```
src/components/
├─ ui/        Button  Badge  Banner  Tabs  Breadcrumbs  EmptyState  Skeleton  Field (Input, Select, Checkbox,
│             Radio, Switch)  Toast  Kbd  Icon
├─ common/    Wordmark  TopBar  TabBar  PersonaMenu  LanguageToggle  DemoBadge  CommandPalette  PageHeader
│             ReferenceTag  Signal  Meter  ProvenanceBadge  LicenseBadge  AccessBadge
├─ search/    SearchField  SearchMode  UnderstandingChips  FilterBar  FacetMenu  ResultList  ResultItem
│             ResultStub  EvidencePanel  ConceptCard  TaughtIn  SearchStates (Loading, Weak, NoResults, Browse)
├─ viewer/    MatchContextBar  PageRail  SlideCanvas  PageSheet  ViewerControls  CitationBox  InfoPanel
│             MetadataList  RestrictedNotice  LinkOnlyRecord
├─ atlas/     AtlasGraph  ConceptNode  GraphLegend  SelectedRelation  LearningPath  MillerColumns
│             CourseTimeline  CourseRelations  CoverageTable
└─ contribute/ Stepper  DropZone  ExtractedPages  SuggestionChip  CourseChoice  LicenseCard  Attestations
              DuplicatePanel  SubmissionSummary  ReviewQueue  ReviewDetail  ReviewChecklist  DecisionBar
src/pages/    Home  Search  Resource  Explore  Course  Concept  Contribute  Review  MySpace  Insights
              Settings  About
```

### 4.2 Props (TypeScript summaries)
The design system lists anatomy and states (DESIGN_SYSTEM.md §9). These are the props to implement:

```ts
type Lang = 'zh' | 'en';
type ModeState = { kind: 'hybrid' } | { kind: 'loading'; pct: number } | { kind: 'lexical'; reason: 'failed' | 'off' | 'warming' };

<TopBar active="search" | "explore" | "contribute" | "myspace" | "review" | "coverage" showQuickSearch={boolean} />
<TabBar active="search" | "explore" | "contribute" | "me" />
<Button variant="primary" | "secondary" | "ghost" | "danger" size="sm" | "md" | "lg" icon? iconOnly? aria-label? />
<SearchField size="hero" | "page" | "compact" value onChange onSubmit placeholderKey="search.placeholder" />
<SearchMode state={ModeState} short?={boolean} />                // strings: mode.* in UI_COPY.md
<UnderstandingChips concepts={ConceptRef[]} intents={Intent[]} expansions={string[]} onRemove />
<FilterBar facets={Facet[]} selected={Record<FacetId, string[]>} onChange onClear />
<ResultItem result={ResultView} selected={boolean} lang={Lang} onOpen onSave onCite onSimilar />
<ResultStub resource={ResourceView} />                         // restricted: no excerpt, no signals
<EvidencePanel sentences={EvidenceSentence[]} sources={EvidenceSource[]} uiLang={Lang} />
<ReferenceTag unit="slide" | "page" | "section" number={9} total?={14} href />
<ProvenanceBadge value={Provenance} />  <LicenseBadge id={LicenseId} />  <AccessBadge value={Access} />
<SlideCanvas slide={SlideView} matches={Range[]} currentMatch={number} />
<PageSheet page={PageView} matches={Range[]} currentMatch={number} />
<AtlasGraph center={ConceptId} depth={1 | 2} nodes={GraphNode[]} edges={GraphEdge[]} onSelectEdge />
<SuggestionChip value label confidence={0.91} basis="alias" | "semantic" state="pencil" | "ink" onAccept onReject />
<Stepper steps={StepDef[]} current={1..6} />
<LicenseCard id selected onSelect />                           // never pre-selected
<Banner kind="demo" | "info" | "restricted" | "error">…</Banner>
<EmptyState icon titleKey bodyKey action? related? />
```

**View models:**
- `ResultView` carries everything a row shows. Build it in `src/search/explain.ts`:
  - `title`, `typeIcon`, `ref`, `meta[]`, `excerpt`, `highlights`.
  - `signals`: `concept`, `term`, `symbol`, `meaning` 0–4, `crossLang`.
  - `badges`, `moreMatches`.
- Components never compute ranking or permissions.
- `EvidenceSentence`: `{ text, lang, sourceIndex, resourceId, chunkId, ref }`.

### 4.3 Behavior every component shares
- **Focus:** a visible 2px `focus-ring` outline. Never remove outlines.
- **Selection:** mint (`bg-selected`), plus a 2px inset `brand` edge for keyboard selection.
- **Disabled:** the control shows why, next to it (e.g. 「請勾選全部 3 項聲明」).
- **Motion:** only the three moments in DESIGN_SYSTEM.md §7. Gate them with `prefers-reduced-motion` and the Settings switch.
- **Re-rank:** implement it with the FLIP technique and the Web Animations API (record each row's top, re-render, animate the difference over 240ms).
- **Copy:** never hard-code it. `t('results.count', { r: 7, p: 12 })`.

### 4.4 AtlasGraph layout (fixed slots, no library)
The graph is HTML nodes over one SVG layer of straight edges.

**Slots, for `depth = 2` (the default on desktop).** Coordinates are the node's top-left corner inside the graph area, as on the canvas:

| Slot | Position (x, y) | Content |
| --- | --- | --- |
| Column L2 | 0, 170 | Second-step concepts on the left, e.g. 敘述統計 (直方圖 屬於 敘述統計) |
| Column L1 | 196, 132 and 196, 208 | Direct prerequisites, e.g. 直方圖 and 色彩模型 (two nodes, stacked) |
| Centre | 392, 170 | The current concept |
| Column R1 | 612, 170 | Direct extensions or related concepts, e.g. 頻域濾波 (related) |
| Above the centre | 392, 40 | The parent (`part_of`), edge labelled 屬於 |
| Below the centre | 392, 300 | An AI-inferred relation, e.g. Python 資料處理 (dashed) |
| Below, right | 612, 300 | A second-step concept on the right, e.g. 傅立葉分析 → 頻域濾波 (prerequisite of the related concept) |

**Geometry and limits:**
- Nodes are 148 × 60, `radius-md`, padding 6 × 12.
- Columns are 48px apart on the left. The gap after the centre is 72px, so edge labels fit.
- Rows are 130px apart.
- A side column holds at most 2 nodes, stacked 76px apart and centred on the main row (y = 132 and 208), so they never touch the row below. Further nodes become a "+N" chip that links to the list view.
- `depth = 1` drops column L2 and every node more than one edge from the centre.

**Node styles:**

| Node | Fill | Border |
| --- | --- | --- |
| Default | `ink-0` | 1px `ink-300` |
| Current | `jade-50` | 2px `brand` |
| AI-inferred (reached only by an `ai_inferred` edge) | `pencil-50` | 1px dashed `pencil-500` |

**Edges:**
- Straight lines between the facing mid-points of two nodes, with round caps and a 6px arrowhead.

| Edge provenance | Stroke |
| --- | --- |
| `curated`, `syllabus_stated`, `prerequisite_stated` | `ink-700` 1.5px solid |
| `curriculum_sequence` | `jade-600` 2px solid |
| `ai_inferred` | `pencil-500` 1.5px, dashed `5 4`, label 「AI 推論」 |

**Accessibility:**
- Each node is an `<a>` to its concept.
- Each edge is a `<button>` hit area (12px wide) that opens SelectedRelation. Its name comes from `a11y.edge.*`.
- A visually hidden list repeats every relation.

**Phones:** below 768px the graph becomes three lists (先備概念, 延伸概念, 相關概念) with the same provenance icons.

---

## 5. Screens: build order and acceptance

Build the shell first. Then build in demo order, so a walkable demo exists as early as possible. Each screen is "done" when it meets its acceptance list in UI_SPEC.md, renders in both languages, and matches its reference render at 1280 × 720.

| Order | Screen | UI_SPEC | Reference render | Data needed |
| --- | --- | --- | --- | --- |
| 0 | App shell: TopBar, TabBar, routes, persona and language stores, Demo badge, palette stub | §1 | (all) | personas.json |
| 1 | Search (results, filters, understanding, source excerpts, states) | §2, §4 | 02-Search, 03-SearchEN, 04-SearchStates | chunks, vectors, atlas |
| 2 | Resource viewer (slides, pages, restricted and link-only variants) | §5 | 05-Viewer | resources, chunks |
| 3 | Home | §3 | 01-Main | stats, recent items |
| 4 | Concept Atlas | §8 | 08-Concept | concepts, edges, course_concepts |
| 5 | Explore and Course | §6, §7 | 06-Explore, 07-Course | colleges, units, courses, relations |
| 6 | Contribute (6 steps + done) | §9 | 09-Contribute, 10-ContributeLicense | R38 sample PDF (content/samples/) |
| 7 | Review | §10 | 11-Review | submissions (IndexedDB), SUB-SEED-01 |
| 8 | About | §13 | 15-About | — |
| 9 | Settings | §13 | 14-Settings | model status |
| 10 | My Space | §11 | 12-MySpace | collections (localStorage) |
| 11 | Insights | §12 | 13-Insights | course_concepts, resources |
| 12 | Phone layouts: Home, Search, Viewer, Contribute | §14 | 16–19 | — |

---

## 6. Search page contract

**URL state:**
- The query and filters live in the hash URL: `#/search?q=…&course=…&sem=…&type=…&lang=…&prov=…&access=…&view=passage`.
- Back and forward restore the query, the filters, the scroll position and the selected row.
- `lang` is the content-language filter. The interface language uses `ui=` (UI_SPEC.md §1.2).

**Sequence for one query:**
1. On submit (Enter or the button), update the URL.
2. Show lexical-plus-concept results at once (target < 300 ms).
3. If the semantic model is ready, embed the query in the worker. Fuse the results and re-rank **once**.
4. Announce 「結果已依語意更新」 in the polite live region.

The rules for that sequence:
- Never re-rank twice for one query.
- Never re-rank while the user is moving through results with `j`/`k`. Wait until 1 s after the last key press.

**Typing:** suggestions come from the concept and course aliases only. Typing never runs a full search.

**Mode indicator:** use exactly the strings `mode.*` in UI_COPY.md:

| State | When |
| --- | --- |
| `hybrid` | Embeddings were used for this result list |
| `loading` | The model is downloading |
| `lexical` with reason `failed` or `off` | The model failed to load, or the user turned it off |

Never show "semantic" or 混合檢索 for a list that did not use embeddings.

**Source excerpts:**
- **Input:** the top 6 permitted passages.
- **Method:** AI_ARCHITECTURE.md §6 Mode A. Split sentences, score them by overlap with the query and expanded terms, re-score the top 15 by embedding similarity when available, and keep the best 2–4, preferring two different sources.
- **Show the panel only when:**
  - at least 2 sentences pass the threshold, and
  - the top passage has a concept or term match.
  Otherwise use the insufficient-evidence state. Calibrate the threshold on Q01–Q18 and record it in `eval/`.
- **Reference:** `harness/search.mjs` implements this contract; `harness/verify.mjs` checks the two rules above (verbatim, permitted) on every query. Port both and keep the same query set as Vitest cases. Baselines: keyword + concept `eval/results-final.md` (74 queries, 110 / 124 checks, 111 / 111 excerpts verbatim, 0 leaks) and hybrid `eval/results-hybrid.md` (117 / 124, 105 / 105, 0 leaks). The known failures are listed in DEMO_STRATEGY.md §7.4–7.5; do not "fix" them with query-specific code.
- **Snippets and counts:** the result snippet, the M in 「N 份資源，M 段符合」 and the Viewer's match list follow `harness/artdata.mjs` (`snippet()`, `counts`, `matchingUnits`). UI_SPEC.md §4 states the rules.
- **Text:** quote sentences verbatim, inside 「」 for zh and “ ” for en. Never paraphrase, translate or join them.
- **Permissions:** restricted, private and link-only resources never reach this step. Write a test for it next to the leak test.

**Keys:**

| Key | Action |
| --- | --- |
| `/` | Focus search, or open the palette elsewhere |
| `j` / `k` (or ↓ / ↑) | Move the selected row |
| Enter | Open the selected row |
| `s` | Save |
| `c` | Copy the citation |
| Esc | Clear the selection |

Keys are inactive while a text input has focus.

---

## 7. Data the UI reads (no new fields)

All fields exist in DATA_SCHEMA.md.

| UI element | Field(s) |
| --- | --- |
| ReferenceTag | chunk `unit` (`slide`, `page`, `section`) + `number`; resource `page_count` / `slide_count` |
| Excerpt highlight | chunk `char_start`, `char_end` + query term offsets |
| Provenance badge, banner | resource `provenance`, including `bibliographic` for textbook records (labels: UI_COPY.md `prov.*`); `synthetic_banner` |
| License badge | `license_id` |
| Access badge, stub | `access`, `access_course_id` |
| Meta row | `unit_id` → unit name; `course_id`; `semester`; `lang`; `instructor_display` or `author_display` |
| Viewer metadata status | resource `field_status` (`verified`, `curated`, `confirmed`, `ai_suggested`, `unverified`) |
| Concept chips (ink or pencil) | `concept_ids` with status `curated`, `ai_suggested` or `contributor_confirmed` |
| Graph edges | `concept_edges` `provenance`; course relations `provenance` |
| Wizard suggestions | submission `ai_suggestions` (`confidence`, `basis`) |
| Attestations | `attestations`. UI items 1 → `original_work`; 2 → `no_exam_content` and `no_personal_data`; 3 → `agreed_policy_version: "demo-1"` |
| Integrity flag | submission `flags` (`exam_keywords`) |

---

## 8. Visual QA and accessibility

**Every day, at the end of the session:**
1. **Screenshots.** Open each route below at 1280 × 720 and 390 × 844, in zh and en. Compare each with its file in `docs/design/screens/`. Check:
   - layout,
   - spacing rhythm,
   - type styles,
   - badge order,
   - color roles.

   Small text-metric differences from fonts are fine; structure differences are not.
2. **Keyboard.** Reach every action with Tab. Check that focus stays visible, Esc closes overlays and returns focus, and `j`/`k`/Enter work on Search.
3. **axe.** If installed, run `@axe-core/playwright`. Zero serious or critical issues.
4. **Reduced motion.** With reduced motion turned on, there is no animation and every state still changes.
5. **Offline fonts.** Block `fonts.googleapis.com` in DevTools and reload. Nothing overflows or overlaps.

**Routes to check** (persona in brackets):

| Route | Persona |
| --- | --- |
| `#/` | P-CHEN |
| `#/search?q=照片太暗、對比度很低，怎麼讓細節變清楚？` (main query, Q24) | P-CHEN |
| `#/search?q=What%20is%20the%20difference%20between%20PVD%20and%20CVD%3F&ui=en` (Q25) | P-LINH |
| `#/search?q=MOSFET%20臨界電壓%20推導` (regression, S6) | P-LIN |
| `#/search?q=quantum%20tunneling%20in%20MRAM` | P-CHEN |
| `#/search?q=` (browse) | P-GUEST |
| `#/r/R37?p=8&q=照片太暗、對比度很低，怎麼讓細節變清楚？` | P-CHEN |
| `#/r/R14` (restricted) | P-LIN, then P-WANG |
| `#/explore/<management college id>/U-AIM` | — |
| `#/course/MDC-DIP` | — |
| `#/concept/K-HISTEQ?depth=2` | — |
| `#/contribute/3` and `#/contribute/5` (after 使用範例檔案, R38) | P-CHEN |
| `#/review` | P-REV |
| `#/me/collections/<seeded id>` | P-CHEN |
| `#/insights` (cross-college table) | P-COORD |
| `#/settings` | — |
| `#/about` | — |

Screenshots taken during QA go in `qa/`, which is git-ignored and never zipped.

---

## 9. Guardrails

**Do:**
- Keep search the centerpiece. On every page, `/` reaches it.
- Show the exact slide or page on every result, citation and evidence sentence.
- Show provenance and license on every resource, in the badge order provenance → license → access → language.
- Mark every AI output as such:
  - pencil, dashed borders for suggestions and inferred links;
  - the 「非 AI 生成」 note for excerpts.
- Keep amber for demo, synthetic or simulated things only. Keep mint for "selected or current" only.
- Keep every fictional name suffixed with （虛構） / (fictional).

**Don't:**
- Don't call lexical results semantic. Don't show the hybrid label before embeddings were used.
- Don't generate, translate or paraphrase passage text anywhere.
- Don't pre-select a license or access level, and don't let AI suggest one.
- Don't show any text from restricted, private or link-only resources in results, excerpts, counts or suggestions.
- Don't use DYU's official logo or emblem, real lecturer names, or real student data.
- Don't add metrics, "time saved" claims or charts of improvements anywhere in the UI.
- Don't add new screens, a sidebar layout, dark mode or features outside MVP_SCOPE.md without a new decision row.

---

## 10. `CLAUDE.md` for the repository (replaces IMPLEMENTATION_PLAN.md §6 rules)

```md
# CLAUDE.md: DYU Knowledge Navigator 大葉知識導航

## Read first
- docs/PROJECT_STATE.md (source of truth; add a D-xx row when a decision changes, never delete rows)
- docs/design/CLAUDE_CODE_HANDOFF.md, then the UI_SPEC.md section for the screen you are building

## Product rules
1. Never invent data. Course names come only from content/atlas/courses.json. No real people's names.
   No performance numbers except in eval/results-*.md written by the harness.
2. Every resource needs provenance, license_id, access, external_ai_ok and ingest_allowed.
   Run `npm run data:build` and `npm test` before finishing a task.
3. Permissions are applied before retrieval. Restricted, private and link-only text never appears in results,
   excerpts, facet counts, suggestions or source excerpts. The leak tests must pass.
4. Source excerpts quote sentences verbatim. No generated, translated or paraphrased passage text.
5. The LLM layer is not part of the competition build (D-55). Do not add LLM code, SDKs or keys.
6. Never put API keys or secrets in code, the bundle, the repository or the ZIP.
7. Label everything simulated or synthetic, with the strings in docs/design/UI_COPY.md.
8. Mode indicator strings are exactly UI_COPY.md mode.*; never call keyword matching semantic.
8a. Normalize extracted PDF text (NFC, then NFKC on CJK radical blocks) before indexing (D-64). Only Markdown, text and
    born-digital PDF are supported; other formats show "not supported yet". Port harness/search.mjs; keep its tests passing.
8b. Hybrid search: tested in Node (117 / 124) and in Chrome through the app's worker (116 / 124 on browser-made query
    vectors; DEMO_STRATEGY.md §7.4, §7.7). τ = 0.86 (src/search/config.ts), recalibrated on browser vectors with
    scripts/calibrate.mjs. Embed one text per call everywhere (q8 vectors depend on their batch). Re-run
    scripts/browser-test.mjs and scripts/calibrate.mjs after any content or model change. If the model cannot be served,
    ship keyword + concept mode: mode.failed, and About's 多語言語意搜尋 row shows 未啟用.
    `npm run eval:hybrid` (and `npm test`) re-checks the browser result from committed vectors, without the model.
8c. List a result only if it can show why it matched (concept, curated part, query word, or hybrid sim ≥ τ), and count
    passages with the viewer's match rule. Never show index bigrams as matched words (AI_ARCHITECTURE.md §5.2a).
    Index a record's `description` only; never index `record_note`.

## UI rules
9. Every visible string goes through t(); zh-TW and en dictionaries must have the same keys (test enforces it).
10. Style with nv- classes and tokens only (src/styles). Tailwind utilities for layout only. No raw hex, no new font sizes.
11. Use Radix primitives for dialogs, menus, popovers, tabs, switches, radios and checkboxes; real buttons and links.
12. Check each screen at 1280×720 and 390×844 in both languages against docs/design/screens/ before calling it done.

## Engineering rules
13. Keep dependencies minimal. Ask before adding a runtime package above 100 KB minified.
14. Cross-platform scripts only (the author uses Windows). No bash-only commands.
15. One feature per session, named by its MVP_SCOPE.md id (e.g. "P0-04 result rows per UI_SPEC §4").
```

---

## 11. Schedule (Fri 11 to Fri 18 Dec)

Phase 4 design finished on Fri 11. The build starts the same day. **Bold** items are P0.

| Day | Build | Content and evidence | Exit check |
| --- | --- | --- | --- |
| **Fri 11** | **Scaffold; styles (§3.3); fonts; i18n with every UI_COPY.md key; app shell (TopBar, TabBar, routes, persona and language stores, Demo badge)**; schemas (zod), `validate.ts` | Text is drafted in `content/`. Start subject reviews (engineering R01–R22); re-confirm course names | The shell renders at 1280 and 390, in zh and en |
| **Sat 12** | **`ingest`, `embed`, `relate`; tokenizer; BM25; query understanding; Search page with real lexical results: field, mode, understanding chips, filter bar, result rows, badges** | Review management and design text (R23–R34, R37, R38); assemble R05, R08, R11 verbatim | Q01–Q03 give sensible lexical results in the UI |
| **Sun 13** | **Dense worker, fusion, single re-rank; source excerpts panel; concept card; search states (loading, weak evidence, no results, restricted stub, browse); Home** | Sign off the reviews; run `harness/` against the built index | Q01–Q04 work end to end, with source excerpts |
| **Mon 14** | **Viewer (KaTeX, highlights, rail, citation, info panel, restricted and link-only variants); Concept page with AtlasGraph and learning path; Explore; Course** | Accept or reject AI-inferred edges | S1 and S4 walkable |
| **Tue 15** | **Contribute (six steps, pdf.js, suggestions, license, attestations, duplicates); Review (queue, detail, checklist, approve → indexed); permission partitions and leak tests; About; Settings (persona, language, reset, model status)** | Lecturer opinions (quick test, if possible) | S5 walkable; leak tests pass; English complete for every built screen |
| **Wed 16** | My Space (collections, checklist); Insights; phone layouts for Home, Search, Viewer, Contribute; command palette; visual QA pass (§8) | **Run the evaluation and ablation; fix content gaps** | Rehearsal of the 2:30 demo at 1280 × 720 |
| **Thu 17** | **Deploy the static demo; README; `package` script** | **Record and subtitle the video (DEMO_PLAN.md §5)**; slides | ZIP ≤ 9.5 MB from the allow-list |
| **Fri 18** | Buffer only: no new features | Final checks (IMPLEMENTATION_PLAN.md §8) | **Submit by 18:00 Taiwan / 17:00 Bangkok** |

**Cut order if behind** (decide by Tue 15 evening):
1. Command palette. `/`, Ctrl K and the quick-search trigger then open the Search page with the field focused.
2. Insights interactivity. Keep a static table without cell popovers.
3. My Space checklists and due dates. Keep plain collections.
4. Phone layouts beyond Home and Search.
5. Settings beyond persona, language, reset and model status.

**Never cut:**
- The four brief queries.
- Exact slide or page references.
- The source excerpts panel.
- The complete English interface.
- Contribution → review → indexed.
- The leak tests.
- Real-versus-simulated labels.

---

## 12. Definition of done for the UI

1. Every P0 screen matches its reference render at 1280 × 720 in structure, type, spacing and color roles, in zh and en.
2. The main query (Q24) and the four brief queries (Q01–Q04) show correct top results, with exact references and a source excerpts panel that quotes only permitted text.
3. The S5 flow works end to end: R38 appears in Q23's top 3 after approval, showing the license the student chose. Q22 with R35 also passes.
4. The mode indicator is truthful in all four states (hybrid, loading, failed, off).
5. Keyboard-only use works on Search, Viewer, Contribute and Review. axe reports no serious issues.
6. Reduced motion and offline fonts both leave every screen usable.
7. Nothing in the UI claims efficiency or performance gains. Evaluation numbers appear only in the slides, from the harness.
