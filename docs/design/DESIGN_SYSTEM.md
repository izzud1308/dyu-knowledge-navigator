# Design System: 大葉知識導航 DYU Knowledge Navigator

Status: Phase 4 · Date: 2026-12-11

**Live references:**
- Design system artifact (tokens, brand book, 18 components with live previews): https://claude.ai/artifact/YFaAtPCDh3SPX6XJd3jVp7
- Design canvas (21 artboards): https://claude.ai/artifact/538oU3TQJztk7YDiD16joY

**Source files in this pack:**
- `tokens/tokens.json` is the single source for token values.
- `tokens/tokens.css` is generated from it.
- `tokens/tailwind-theme.css` maps the tokens into Tailwind v4.
- `tokens/components.css` is the reference stylesheet behind every artboard (classes prefixed `nv-`).

---

## 1. Design direction

**Concept: an academic editorial interface with the precision of a modern tool.** Pages read like a well-made digital library: paper-toned backgrounds, ink text, and serif titles at page scale. The working surfaces behave like Linear and Notion: compact controls, hairline structure and keyboard access. The search page borrows Perplexity's shape, with an answer column beside the results. Here that answer only quotes the sources; it never generates text.

**What makes it specific to DYU and to this product, not a generic SaaS kit:**

| Choice | Why it belongs to this product |
| --- | --- |
| **Noto Serif TC** for page titles (resources, concepts, courses, units, the home headline) | Taiwanese academic publishing and library catalogues set titles in Ming-style serifs. It makes a resource page feel like a catalogue entry. |
| **The 知 seal** beside the wordmark | It borrows the seal (印章) convention of authority and verification. It is type, not an illustration, and it is deliberately **not** DYU's official logo. |
| **Ink and pencil** for confirmed versus AI-suggested information | It borrows a student's notebook: pencil for tentative notes, ink once checked. AI suggestions are dashed and pencil-blue until a person confirms them. |
| **The highlighter** on matched passages | It is how students mark printed notes. Matches are highlighted and bolded, so they still read without color. |
| **The reference tag** (投影片 9 / 14, 第 3 頁) on every passage | It works like a shelf mark: every piece of evidence says exactly where it lives. |
| **Amber means demo** | Honesty is part of the visual language. Anything synthetic or simulated carries amber on the item itself. |

**What was deliberately avoided:**
- Dashboards made of KPI cards.
- Identical rounded cards with soft shadows.
- Gradient washes.
- Purple or sparkle "AI" styling.
- Emoji.
- All-caps labels.
- Monospace labels for IDs or numbers.
- Colored left-border accents.

---

## 2. Principles

1. **Search is the stage.** The search field is the largest control on any page that has one, and every page can reach search with `/` or Ctrl K.
2. **Every passage carries its reference.** No excerpt is shown without its reference tag, course, semester and provenance badge.
3. **Ink and pencil.** Confirmed information is ink; AI suggestions are pencil until a person inks them. AI never fills license, access, authorship or originality.
4. **Paper quiet, green purposeful.** DYU green marks identity, action and selection only. Large areas stay paper and white.
5. **Demo honesty is designed in.** Amber marks synthetic and simulated items wherever they appear.
6. **Accessible as drawn.**
   - Text meets 4.5:1 and marks meet 3:1.
   - Every state pairs color with a word or icon.
   - Every control is keyboard reachable.

---

## 3. Color

### 3.1 Palette and roles

The user's suggested palette is kept, with two additions:
- A text-safe green, **#087B61** (`jade-700`). The brand **#098C6E** reaches only 4.21:1 on white, so it is reserved for marks, focus rings and large elements.
- A control-border grey, **#828C88** (`ink-400`), so that inputs meet the 3:1 boundary rule.

| Role | Token | Hex | Where |
| --- | --- | --- | --- |
| DYU green (brand mark) | `brand` = `jade-600` | #098C6E | Seal, active nav underline, focus ring, ready dot, current graph node border, progress |
| Green for text and action | `text-link`, `action` = `jade-700` | #087B61 | Links, primary buttons (white text 5.23:1) |
| Deep emerald | `action-hover` = `jade-800` | #065F46 | Hover, selected text on mint |
| Mint | `bg-selected` = `jade-100` | #E8F5EF | Selected rows, active filters, current step |
| Paper | `bg-page` = `ink-50` | #F7F9F8 | App background |
| Surface | `bg-surface` = `ink-0` | #FFFFFF | Panels, lists, canvases |
| Ink | `text-primary` = `ink-900` | #182B25 | All primary text |
| Demo amber | `amber-50` / `amber-800` | #FFF5E1 / #7C5500 | Synthetic and simulated badges, demo banner, Demo badge |
| Open blue | `blue-50` / `blue-700` | #EDF6FF / #1364B0 | Open-licensed badges, cross-language labels, info notices |
| Restricted rust | `rust-50` / `rust-700` | #FFF1EC / #AD4216 | Course-restricted badges and stubs |
| AI pencil | `pencil-50` / `pencil-500` / `pencil-700` | #F4F7FC / #7687A5 / #506386 | AI-suggested chips and fields, AI-inferred edges |
| Highlighter | `highlight-100` / `highlight-300` | #FFF2AB / #FFDA5A | Matched text; the current match |
| Error | `red-50` / `red-700` | #FFF1EF / #BA2B28 | Errors, reject, integrity flags |

### 3.2 Contrast (measured)

| Foreground | Background | Ratio | Use |
| --- | --- | --- | --- |
| text-primary ink-900 `#182b25` | bg-surface `#ffffff` | 14.88:1 | text |
| text-primary ink-900 `#182b25` | bg-page `#f7f9f8` | 14.07:1 | text |
| text-secondary ink-600 `#505d58` | bg-surface `#ffffff` | 6.89:1 | text |
| text-secondary ink-600 `#505d58` | bg-page `#f7f9f8` | 6.52:1 | text |
| text-tertiary ink-500 `#626d69` | bg-surface `#ffffff` | 5.37:1 | text |
| text-tertiary ink-500 `#626d69` | bg-page `#f7f9f8` | 5.08:1 | text |
| text-tertiary ink-500 `#626d69` | bg-selected jade-100 `#e8f5ef` | 4.79:1 | text |
| text-link jade-700 `#087b61` | bg-surface `#ffffff` | 5.23:1 | text |
| text-link jade-700 `#087b61` | bg-page `#f7f9f8` | 4.95:1 | text |
| text-link jade-700 `#087b61` | bg-selected jade-100 `#e8f5ef` | 4.67:1 | text |
| text-on-action white `#ffffff` | action jade-700 `#087b61` | 5.23:1 | text |
| jade-800 `#065f46` | bg-selected jade-100 `#e8f5ef` | 6.86:1 | text |
| brand jade-600 (marks only) `#098c6e` | bg-surface `#ffffff` | 4.21:1 | non-text (3:1) |
| focus-ring jade-600 `#098c6e` | bg-page `#f7f9f8` | 3.98:1 | non-text (3:1) |
| focus-ring jade-600 `#098c6e` | bg-selected jade-100 `#e8f5ef` | 3.76:1 | non-text (3:1) |
| border-control ink-400 `#828c88` | bg-surface `#ffffff` | 3.47:1 | non-text (3:1) |
| border-control ink-400 `#828c88` | bg-page `#f7f9f8` | 3.28:1 | non-text (3:1) |
| amber-800 `#7c5500` | amber-50 `#fff5e1` | 6.15:1 | text |
| amber-600 (icon) `#b07800` | amber-50 `#fff5e1` | 3.51:1 | non-text (3:1) |
| blue-700 `#1364b0` | blue-50 `#edf6ff` | 5.53:1 | text |
| rust-700 `#ad4216` | rust-50 `#fff1ec` | 5.34:1 | text |
| pencil-700 `#506386` | pencil-50 `#f4f7fc` | 5.64:1 | text |
| pencil-500 (dashed border) `#7687a5` | pencil-50 `#f4f7fc` | 3.38:1 | non-text (3:1) |
| pencil-500 (dashed border) `#7687a5` | bg-surface `#ffffff` | 3.63:1 | non-text (3:1) |
| red-700 `#ba2b28` | bg-surface `#ffffff` | 6.06:1 | text |
| red-700 `#ba2b28` | red-50 `#fff1ef` | 5.51:1 | text |
| ink-900 on highlight-100 `#182b25` | highlight-100 `#fff2ab` | 13.14:1 | text |
| ink-900 on highlight-300 `#182b25` | highlight-300 `#ffda5a` | 10.93:1 | text |
| ink-700 on ink-100 (badge) `#394742` | ink-100 `#eef2f0` | 8.63:1 | text |
| ink-800 passage text `#253630` | bg-surface `#ffffff` | 12.73:1 | text |

**Rules:**
- Never put green text lighter than `jade-700` on any ground.
- Never tell states apart by hue alone.
- Data greens (`jade-300` to `jade-500`) appear only in the coverage matrix and progress fills.
- Amber is reserved for demo content. Warnings that are not about demo content use red with an icon and a word.

### 3.3 All color tokens

| Token | Value | Usage |
| --- | --- | --- |
| `jade-50` | `#effaf5` | Faint green wash: hover on selected rows and the current graph node fill. Never a text ground for green text below jade-700. |
| `jade-100` | `#e8f5ef` | Mint. Selected rows, active filter chips, current nav item fill. jade-800 and ink-900 text read on it. |
| `jade-200` | `#c6e9db` | Border of active filter chips and selected concept chips (decorative; the fill and text carry the state). |
| `jade-300` | `#97d5be` | Data only: coverage heat step 2 and atlas node tints. Not for text or borders. |
| `jade-400` | `#60ba9d` | Data only: coverage heat step 3. |
| `jade-500` | `#2ea282` | Data only: coverage heat step 4; progress fill on jade-100 tracks. |
| `jade-600` | `#098c6e` | DYU green, the brand anchor. Seal mark, focus ring, active nav underline, current graph node border, ready-state dot. 4.21:1 on white: large text and marks only, never small text. |
| `jade-700` | `#087b61` | Green for text and fills: links on surface, paper and mint; primary button fill under white text (5.23:1). |
| `jade-800` | `#065f46` | Deep emerald. Primary button hover; text on jade-100 (6.86:1); selected filter text. |
| `jade-900` | `#024633` | Primary button pressed; text on jade-200. |
| `jade-950` | `#052e22` | Deepest green: cover and footer blocks only. |
| `ink-0` | `#ffffff` | Surface: panels, result lists, slide and page canvases, inputs. |
| `ink-25` | `#fbfcfb` | Row hover on surface; table header band. |
| `ink-50` | `#f7f9f8` | Paper: the app background behind panels. |
| `ink-100` | `#eef2f0` | Subtle fill: hover on paper, signal tokens, code blocks, disabled controls. |
| `ink-150` | `#e3e8e6` | Hairline: dividers between rows and panel outlines (decorative). |
| `ink-200` | `#d4dbd8` | Borders of labelled buttons, filter chips and reference tags (the label identifies the control). |
| `ink-300` | `#b8c0bc` | Atlas node borders; disabled control borders. |
| `ink-400` | `#828c88` | Control border for inputs, selects and checkboxes: 3.47:1 on surface, 3.28:1 on paper. |
| `ink-500` | `#626d69` | Tertiary text: placeholders, hints, counts. 5.37:1 on surface, 5.08:1 on paper, 4.79:1 on mint. |
| `ink-600` | `#505d58` | Secondary text: metadata, labels, inactive nav. 6.89:1 on surface, 6.52:1 on paper. |
| `ink-700` | `#394742` | Strong secondary text; curated (ink) atlas edges; text on ink-100 badges. |
| `ink-800` | `#253630` | Passage text in results and the viewer. |
| `ink-900` | `#182b25` | Primary text and headings on surface, paper and mint (14.88:1 on surface). |
| `amber-50` | `#fff5e1` | Ground of demo notices and synthetic or simulated badges. |
| `amber-100` | `#fee4bc` | Border of the demo banner; loading-state halo. |
| `amber-300` | `#efc37e` | Dashed outline of simulated-integration badges. |
| `amber-600` | `#b07800` | Icons in demo badges and the loading dot (3.51:1 on amber-50). |
| `amber-800` | `#7c5500` | Text on amber-50 (6.15:1): synthetic and simulated labels, demo banner copy. |
| `blue-50` | `#edf6ff` | Ground of open-licensed badges and info notices. |
| `blue-300` | `#98c2f0` | Border of info notices. |
| `blue-700` | `#1364b0` | Text on blue-50 (5.53:1) and on surface: open-licensed labels, info copy. |
| `rust-50` | `#fff1ec` | Ground of course-restricted badges and stubs. |
| `rust-300` | `#f1aa92` | Border of restricted stubs. |
| `rust-700` | `#ad4216` | Text and lock icon on rust-50 (5.34:1): course-restricted labels. |
| `pencil-50` | `#f4f7fc` | Ground of AI-suggested chips and fields. |
| `pencil-100` | `#e2e8f3` | Track of AI confidence bars. |
| `pencil-500` | `#7687a5` | Dashed borders of AI-suggested chips and dashed AI-inferred atlas edges (3.38:1 on pencil-50, 3.63:1 on surface). |
| `pencil-700` | `#506386` | Text on pencil-50 (5.64:1): AI-suggested labels and confidence values. |
| `red-50` | `#fff1ef` | Ground of error notices. |
| `red-300` | `#f8a59b` | Border of the reject button and error notices. |
| `red-700` | `#ba2b28` | Error text and reject actions on surface (6.06:1) and red-50. |
| `highlight-100` | `#fff2ab` | Highlighter for matched terms and passages; ink-900 text reads on it (13.1:1). |
| `highlight-300` | `#ffda5a` | The current match in the viewer while stepping through matches (ink-900 10.9:1). |
| `bg-page` | `{ink-50}` | App background (paper). |
| `bg-surface` | `{ink-0}` | Panels, lists, canvases, inputs. |
| `bg-subtle` | `{ink-100}` | Hover on paper and quiet fills. |
| `bg-selected` | `{jade-100}` | Selected rows, active filters and current items. |
| `border-hairline` | `{ink-150}` | Dividers and panel outlines. |
| `border-strong` | `{ink-200}` | Borders of labelled buttons, chips and tags. |
| `border-control` | `{ink-400}` | Input, select and checkbox boundaries (3:1). |
| `text-primary` | `{ink-900}` | Body and headings on surface, paper and mint. |
| `text-secondary` | `{ink-600}` | Metadata and labels on surface and paper. |
| `text-tertiary` | `{ink-500}` | Hints, placeholders and counts on surface, paper and mint. |
| `text-link` | `{jade-700}` | Links on surface, paper and mint. |
| `text-on-action` | `{ink-0}` | Text and icons on action fills. |
| `brand` | `{jade-600}` | The DYU green mark: seal, active indicators, ready dot. |
| `action` | `{jade-700}` | Primary button fill. |
| `action-hover` | `{jade-800}` | Primary button hover. |
| `action-pressed` | `{jade-900}` | Primary button pressed. |
| `focus-ring` | `{jade-600}` | 2px focus outline with 2px offset; at least 3.7:1 on surface, paper and mint. |

---

## 4. Typography

**Families:**

| Family | Stack | Used for |
| --- | --- | --- |
| `display` | "Noto Serif TC", "Source Han Serif TC", "Songti TC", serif | Page-level titles only (`display-xl`, `display-l`, `display-m`) |
| `sans` | "IBM Plex Sans", "Noto Sans TC", "Microsoft JhengHei UI", "Microsoft JhengHei", "PingFang TC", system-ui, sans-serif | Everything else. Latin letters render in Plex, Chinese in Noto Sans TC. |
| `mono` | "IBM Plex Mono", "Cascadia Mono", Consolas, ui-monospace, monospace | Code and LaTeX source only |

**Loading:**
- Load all four families from Google Fonts with one `css2` link and `display=swap`: Plex Sans 400/500/600, Plex Mono 400/500, Noto Sans TC 400/500/600/700, Noto Serif TC 600/700. Google slices the Chinese fonts by unicode range, so only the glyphs a page uses are downloaded.
- Offline, or when Google Fonts is blocked, the stacks fall back to Microsoft JhengHei (Windows) or PingFang TC (macOS), and the serif titles fall back to the system serif. Layouts must survive this, so never size a box to a font's exact width.
- Webfonts are not bundled (D-40): Chinese webfonts would break the 10 MB ZIP budget.

**Scale:**

| Style | Family | Size / line height | Weight | Use |
| --- | --- | --- | --- | --- |
| `display-xl` | display | 44px / 56px | 600 | Homepage headline only. Mobile: 30px/40px. |
| `display-l` | display | 32px / 42px | 600 | Page titles of resources, concepts, courses and units. Mobile: 24px/32px. |
| `display-m` | display | 24px / 32px | 600 | Titles of collections, workflow pages and About sections. |
| `title-l` | sans | 20px / 28px | 600 | Section headings inside a page. |
| `title-m` | sans | 16px / 24px | 600 | Result titles, panel titles, dialog titles. |
| `title-s` | sans | 14px / 20px | 600 | Small headings, table headers, facet group names. Sentence case, never all caps. |
| `input-l` | sans | 18px / 28px | 400 | Text typed into the hero and page search fields. |
| `body-l` | sans | 16px / 28px | 400 | Reading text: note pages in the viewer, About, guidelines. |
| `excerpt` | sans | 15px / 26px | 400 | Passages in search results and the evidence panel. |
| `body` | sans | 14px / 22px | 400 | Default UI text: controls, lists, forms. |
| `body-s` | sans | 13px / 20px | 400 | Metadata rows, secondary labels, helper text. |
| `caption` | sans | 12px / 16px | 500 | Badges, tags and counts. The smallest size; never body copy. |
| `mono-s` | mono | 13px / 20px | 400 | Code and LaTeX source only. Not for labels or numbers. |

**Typography rules:**
- The serif appears only at page scale. Any title below 20px uses `sans`.
- Set excerpts in `excerpt` (15/26), never smaller. Passages are the product.
- Bold the matched words inside highlighted passages (600).
- Use tabular figures (`font-variant-numeric: tabular-nums`, class `nv-num`) for slide and page numbers, counts, scores and semesters.
- No negative letter-spacing on mixed Chinese and Latin text, and no all caps.
- Line length: reading text at most `reading-max` (680px); results at most `results-max` (720px).
- Leave a space between Chinese and Latin letters or numerals (「MOS 電容」「第 3 頁」). Use full-width punctuation in Chinese.
- Render formulas with KaTeX at the surrounding text size (`.katex { font-size: 1.06em }`). On canvases they render as MathML.

---

## 5. Spacing, layout and breakpoints

### Spacing (4px base)

| Token | Value | Usage |
| --- | --- | --- |
| `space-0-5` | `2px` | Gap between an icon and a count inside a badge. |
| `space-1` | `4px` | Tight gaps: chip icon to text, stacked meta lines. |
| `space-2` | `8px` | Gaps between chips and buttons in a row. |
| `space-3` | `12px` | Padding of compact rows; gap between result meta and excerpt. |
| `space-4` | `16px` | Panel padding on mobile; gap between form fields. |
| `space-5` | `20px` | Result row padding (horizontal). |
| `space-6` | `24px` | Page gutter at lg; panel padding on desktop. |
| `space-8` | `32px` | Page gutter at xl; gap between page columns. |
| `space-10` | `40px` | Gap between page sections. |
| `space-12` | `48px` | Gap between the results column and the side column. |
| `space-16` | `64px` | Top padding of the homepage hero. |
| `space-20` | `80px` | Large section breaks on About and Home. |

### Layout

- **Grid:**
  - Content aligns left inside `content-max` (1200px), with page gutters of `space-8` (32px) at xl, `space-6` at lg and `space-4` on phones.
  - Full-width tools (viewer, explorer, review, My Space, coverage, settings) use a 1280px max with 24px gutters, so their three zones fit.
- **Primary design width: 1280 × 720.** The competition video records this window at 100% zoom, so every core screen must work at 1280 with its key content above y = 720.
- **Columns:**
  - The main column flexes (`flex: 999 1 560px`).
  - Side columns take `flex: 1 1 280–340px`.
  - With `flex-wrap: wrap`, side columns drop below the main column on narrow screens without extra media queries.

### Sizes and breakpoints

| Token | Value | Usage |
| --- | --- | --- |
| `topbar-height` | `56px` | Top bar on desktop; 52px on mobile. |
| `tabbar-height` | `56px` | Mobile bottom tab bar, plus the safe area. |
| `control-sm` | `28px` | Small buttons, chips inside panels. |
| `control-md` | `36px` | Default buttons and inputs. |
| `control-lg` | `44px` | Large buttons; mobile touch targets. |
| `search-xl` | `60px` | Hero search field height. |
| `search-md` | `48px` | Search field on the results page. |
| `content-max` | `1200px` | Maximum page content width. |
| `results-max` | `720px` | Results column on the search page. |
| `reading-max` | `680px` | Reading measure for pages, notes and About. |
| `side-panel` | `340px` | Side column on search, concept and course pages. |
| `viewer-rail` | `168px` | Page and slide rail in the viewer. |
| `viewer-info` | `320px` | Info panel in the viewer. |

**Breakpoints (min-width):**

| Token | Value | Usage |
| --- | --- | --- |
| `bp-sm` | `640px` | Large phones. |
| `bp-md` | `768px` | Tablets: side columns stack under the main column; below this, phone patterns and the graph becomes lists. |
| `bp-lg` | `1024px` | Small laptops: side columns narrow to 280px; the viewer info panel becomes a drawer. |
| `bp-xl` | `1280px` | The demo layout (1280 x 720 recording). |
| `bp-2xl` | `1440px` | Wide: result preview docks beside the list. |

| Width | Behavior |
| --- | --- |
| ≥ 1440 (`bp-2xl`) | Search can dock a result preview beside the list (optional) |
| 1280 (`bp-xl`) | The reference layout: all artboards |
| 1024–1279 (`bp-lg`) | Side columns narrow to 280px; the viewer's info panel becomes a drawer (button "資訊") |
| 768–1023 (`bp-md`) | Side columns stack below the main column; the explorer's Miller columns become a two-step drill-down; the concept graph stays |
| < 768 | Phone patterns (UI_SPEC.md §14): the bottom tab bar replaces top nav items; filters open in a bottom sheet; the concept graph becomes grouped lists; the viewer goes full-screen with a bottom sheet |

---

## 6. Shape, borders and elevation

### Radius follows hierarchy

| Token | Value | Usage |
| --- | --- | --- |
| `radius-xs` | `4px` | Badges, reference tags, signal tokens. |
| `radius-sm` | `6px` | Buttons, inputs, menu items. |
| `radius-md` | `8px` | Atlas nodes, notices, small panels. |
| `radius-lg` | `12px` | Panels, result lists, slide canvas, popovers. |
| `radius-xl` | `16px` | The hero search field and dialogs. |
| `radius-pill` | `999px` | Filter chips, understanding chips, AI-suggestion chips. |

### Borders

| Token | Use |
| --- | --- |
| `border-hairline` (`ink-150`) | Dividers between rows and panel outlines. Decorative; structure, not identification. |
| `border-strong` (`ink-200`) | Labelled buttons, filter chips, reference tags. The label identifies the control. |
| `border-control` (`ink-400`, 3.47:1) | Inputs, selects, checkboxes, radios and switch tracks. The boundary identifies the control. |

### Elevation (shadows mean floating)

| Token | Value | Usage |
| --- | --- | --- |
| `shadow-1` | `0 1px 2px rgba(24, 43, 37, 0.06)` | Resting lift for the slide canvas and page sheets. |
| `shadow-2` | `0 1px 2px rgba(24, 43, 37, 0.06), 0 6px 20px rgba(24, 43, 37, 0.08)` | Popovers, menus, the preview drawer. |
| `shadow-3` | `0 2px 6px rgba(24, 43, 37, 0.08), 0 20px 48px rgba(24, 43, 37, 0.16)` | Command palette and dialogs. |
| `shadow-search` | `0 1px 2px rgba(24, 43, 37, 0.06), 0 8px 28px rgba(9, 140, 110, 0.10)` | The hero search field only. |

### Stacking

| Token | Value | Usage |
| --- | --- | --- |
| `z-topbar` | `30` | Sticky top bar and sticky query bar. |
| `z-drawer` | `40` | Preview drawer and mobile sheets. |
| `z-palette` | `50` | Command palette and dialogs. |
| `z-toast` | `60` | Toasts. |

---

## 7. Motion

| Token (CSS) | Value | Use |
| --- | --- | --- |
| `--dur-fast` | 120ms | Hover, press, chip toggle |
| `--dur-panel` | 180ms | Menus, popovers, drawers, bottom sheets |
| `--dur-page` | 240ms | Route transitions (fade only) |
| `--ease` | `cubic-bezier(0.2, 0, 0, 1)` | All of the above |

Motion only answers an action:
- **Re-rank:** when the semantic model becomes ready, results re-rank once. Rows slide to their new positions over 240ms and the mode indicator changes to 混合檢索.
- **Highlighter sweep:** when the viewer opens at a match, the highlighter sweeps once across the passage (300ms).
- **Pencil to ink:** confirming an AI suggestion turns the dashed border solid over 180ms and the check icon appears.

With `prefers-reduced-motion: reduce`, there are no transitions, no shimmer and no sweep. The state still changes.

---

## 8. Iconography

- Use **Lucide** at stroke width 1.75, through `lucide-react` in the app and inline SVG on canvases.
- Sizes:
  - 14px in badges and meta rows.
  - 16px inline and in buttons.
  - 20px in navigation and the hero field.
- Icons inherit `currentColor`.
- No emoji, and no sparkle icons for AI.

| Meaning | Icon | Meaning | Icon |
| --- | --- | --- | --- |
| Slides 投影片 | `Presentation` | Official public data | `Landmark` |
| Note 筆記 | `NotebookPen` | Open licensed | `BookOpen` |
| Exercises 習題 | `ListChecks` | Original demo | `PenLine` |
| Lab 實驗 | `FlaskRound` | Synthetic demo | `FlaskConical` |
| Study guide 讀書指引 | `BookMarked` | Simulated integration | `Plug` |
| Glossary 術語表 | `Languages` | DYU internal | `Building2` |
| Textbook record 書目 | `Library` | Course restricted | `Lock` |
| Open excerpt 開放資源 | `BookOpen` | Private | `EyeOff` |
| Page reference | `FileText` | AI suggestion | `PencilLine` |
| Concept | `Waypoints` | Cross-language | `Languages` |
| Unit or program | `GraduationCap` | Semester | `Calendar` |
| Save | `Bookmark` | Cite | `Quote` |
| Similar | `Layers` | Report | `Flag` |

---

## 9. Components

Every component below has a live preview in the design system artifact and is styled in `tokens/components.css`. React names and props are the implementation contract (CLAUDE_CODE_HANDOFF.md §4).

| Component | Anatomy | Variants and states | React props (summary) |
| --- | --- | --- | --- |
| **Wordmark** | 知 seal (30px, `brand`, Noto Serif TC 700 white) + 大葉知識導航 (15/19 600) + DYU Knowledge Navigator (11/14) | Sizes `md`, `lg` (44px seal) | `size` |
| **TopBar** | Wordmark, primary nav, quick search, 中/EN segmented control, persona, Demo badge | Active item has a 2px `brand` underline; Review shows a count; quick search is hidden on Home and Search | `active`, `persona`, `lang`, `showQuickSearch` |
| **TabBar** (mobile) | 4 items: 搜尋, 探索, 分享, 我的 | Active item `jade-800` with `brand` icon | `active` |
| **Button** | Optional icon + verb label | `primary`, `secondary`, `ghost`, `danger`; sizes `sm` 28, `md` 36, `lg` 44; hover, pressed, focus, disabled | `variant`, `size`, `icon`, `iconOnly`, `disabled` |
| **SearchField** | Search icon, input, clear button, go button | `hero` (60px, `radius-xl`, `shadow-search`), `page` (48px); idle, focused (`brand` border + halo), filled | `size`, `value`, `onSubmit`, `placeholder` |
| **SearchMode** | Dot + label (+ progress) | `ready` 混合檢索, `loading` with %, `keyword` 關鍵字＋概念 | `state`, `progress` |
| **UnderstandingChips** | Label 理解為 + chips + "also searching" text | `concept` (mint), `intent` (surface); removable | `concepts[]`, `intents[]`, `expansions[]`, `onRemove` |
| **FilterBar** + **FacetMenu** | Pill chips with chevron; menu with search, groups, checkboxes, counts | Chip `default`, `active` (value shown, mint); menu item hover, checked | `facets[]`, `selected`, `onChange` |
| **ResultItem** | Type icon, title, ReferenceTag, meta row, excerpt with highlights, why-matched signals, badges, "另有 N 處符合", row actions | `default`, `hover`, `selected` (keyboard; inset `brand` edge), `stub` (restricted: no excerpt, rust notice) | `result`, `selected`, `onOpen`, `onSave`, `onCite`, `onSimilar` |
| **EvidencePanel** | Title 來源摘錄, note "not AI-generated", 2–4 quoted sentences with cite markers, numbered source list with reference tags | Hidden when evidence is insufficient; cite hover highlights its source row | `sentences[]`, `sources[]` |
| **ReferenceTag** | Icon + unit + number + total | Slide or page; zh/en wording; hover and focus `brand` border | `unit`, `number`, `total`, `href` |
| **Badge** | Icon + word | Provenance ×5, license, access ×3, language, cross-language | `kind`, `label` |
| **Signal** | Small token for why-matched | Text, bold term, meter (4 bars) | `children`, `strength` |
| **SuggestionChip** | Value, confidence bar, basis | `pencil` (AI, dashed), `ink` (confirmed, check) | `value`, `confidence`, `basis`, `state`, `onAccept`, `onReject` |
| **AtlasGraph** | Nodes (zh + en), straight edges with heads, legend | Node `default`, `current` (2px `brand`), `ai` (dashed pencil); edges `ink`, `pencil` dashed, `official` 2px green | `center`, `nodes[]`, `edges[]`, `depth` |
| **Stepper** | Numbered steps with title and description | `done` (green filled check), `current` (mint row, `brand` ring), `upcoming` | `steps[]`, `current` |
| **Banner** | Icon + one or two sentences + one link | `demo` (amber), `info` (blue), `restricted` (rust), `error` (red) | `kind`, `children` |
| **EmptyState** | Icon tile, title, direction, one action, related links | Insufficient evidence, empty collection, no access | `title`, `body`, `action`, `related[]` |
| **Skeleton** | Shapes matching a result row | Shimmer (off with reduced motion) | `rows` |
| **SlideCanvas** / **PageSheet** | 16:9 slide or paper sheet; title, body (Markdown + KaTeX), captions, footer | Matches `highlight-100`; current match `highlight-300` | `unit`, `content`, `matches[]`, `currentMatch` |
| **Tabs** | Labels + optional counts | Active underline `brand` | `items[]`, `active` |
| **Breadcrumbs** | Links with chevrons | Last item is plain text with `aria-current` | `items[]` |
| **Inputs** | Text input, select, checkbox, radio, switch | Focus ring; `nv-field--ai` pencil state for AI-suggested values | as standard |
| **Table** | `nv-table` with `th scope="col"` header and `th scope="row"` first column | Hairline rows; last row without border | standard table markup |
| **CommandPalette** | Search input, grouped results (概念, 課程, 最近的搜尋), keyboard hints | Hover and active item; Esc closes | `open`, `onClose` |
| **Persona switcher** | Avatar + name (虛構) + role | Reviewer and coordinator avatars use blue and amber tints | `persona`, `onChange` |

---

## 10. States (applies to every component)

| State | Treatment |
| --- | --- |
| Hover | `bg-subtle` on paper; `ink-25` on surface rows; text to `text-primary` |
| Focus | 2px `focus-ring` outline with 2px offset; never removed |
| Selected | `bg-selected` + `jade-800` text; keyboard-selected rows add a 2px inset `brand` edge |
| Pressed | Primary `action-pressed`; others one step darker fill |
| Disabled | `ink-100` fill, `ink-500` text, `ink-150` border, `cursor: not-allowed`; the reason is stated nearby |
| Loading | Skeletons shaped like the content; the search mode indicator tells the truth about retrieval |
| Empty | Title + one sentence of direction + one action |
| Error | Red banner: what happened and what to do; never "something went wrong" alone |
| AI-suggested | Pencil: `pencil-50` fill, dashed `pencil-500` border, `pencil-700` label with confidence |
| Demo content | Amber badge on the item; full-width amber banner on its page |

---

## 11. Voice and copy

- **Language:** zh-TW is the default. The English interface is complete: every string has an English version (UI_COPY.md), toggled with 中 / EN, stored in settings, and carried by shared links as `ui=en`.
- **Tone:** plain verbs, sentence case in English, no exclamation marks, no filler.
- **Buttons say what happens:** 開啟於投影片 9, 送出審核, 核准並加入索引. The toast repeats the verb: 已送出審核.
- **Formats:**
  - Semesters: `114-1`.
  - References: 投影片 9 / 14, 第 3 頁; in English "Slide 9 of 14", "p. 3".
  - Dates: 2027-01-11, or relative ("2 分鐘前") in lists.
- **Fictional people** always carry （虛構） / (fictional). Instructors on synthetic material are 示範教師 A.
- **Never claim efficiency.** The coverage view describes distribution only.

---

## 12. Accessibility checklist

- Text 4.5:1; large display, control borders, focus rings and meaningful icons 3:1 (table in §3.2).
- Real elements: `<button>`, `<a href>`, `<input>` with `<label>`, `<table>` with header scopes.
- Icon-only buttons have `aria-label`. Decorative icons are `aria-hidden`.
- Highlights use `<mark>`, plus bold for the matched words.
- Lists of results are an `<ol>`/`<section>` with headings; the result count is announced (`aria-live="polite"`) when the search changes, and again when the hybrid re-rank completes.
- Graph edges have names. Below `bp-md` the graph becomes lists.
- Touch targets are at least 44px on phones.
- Every page sets `lang` to match the interface (`zh-Hant` or `en`). Mixed passages carry their own `lang`.
- Reduced motion is respected.
