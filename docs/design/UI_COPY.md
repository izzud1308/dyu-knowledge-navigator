# UI Copy: zh-TW and English strings

Status: Phase 4 · Date: 2026-12-11

**Purpose:** the string table for `src/i18n/zh-TW.json` and `src/i18n/en.json`.
- Keys are suggestions; the text is final unless the author edits it.
- The strings match the canvas artboards.
- Interface default: zh-TW. English is a complete toggle (D-44).

---

## 1. Rules

**Voice:**
- Plain, calm and specific. Say what happened and what to do next.
- No exclamation marks, no apologies, no marketing words ("powerful", "seamless", "smart").
- Buttons name the action ("儲存到收藏" / "Save to collection"). The toast repeats the verb ("已儲存" / "Saved").

**What gets translated:**
- **Resource content is never translated.** Titles, excerpts and evidence stay in their source language in both interfaces.
- Concept and course names show the label for the interface language when one exists; otherwise the original.
- English course names are working translations, shown with 「（英文為暫譯）」 / "(working translation)" on course and unit pages.

**Fictional people:**
- Names always carry 「（虛構）」 in zh and "(fictional)" in en, e.g. 林同學（虛構） / Lin (fictional).
- Linh stays "Linh".
- Synthetic instructors are 示範教師 A / Demo Lecturer A (DATA_SCHEMA.md `instructor_display`).
- Original notes that the author wrote in a student's voice show a fictional author from an allow-list, e.g. 「學生筆記：張同學（虛構）」 / "Student note: Zhang (fictional)". Their provenance badge still says 作者原創 / Original demo.

**Formatting:**

| Thing | zh-TW | en |
| --- | --- | --- |
| Semester | `114-1` (ROC year + term) | `114-1`; tooltip "Academic year 2025–26, fall term" |
| Date | 2026-12-11; relative: 2 分鐘前 | 2026-12-11; relative: 2 min ago |
| Counts | 7 份資源、12 段符合 | 7 resources, 12 matching passages |
| Reference tag | 投影片 9 / 14、第 3 頁 | Slide 9 of 14, p. 3 |
| Punctuation | Full-width （），、：；「」 | ASCII; curly quotes in prose |
| Between Latin and CJK | No added spaces in prose, except around Latin words and numbers (MOSFET 臨界電壓) | — |

**Terminology (use these and only these):**

| zh-TW | en | Notes |
| --- | --- | --- |
| 搜尋 | Search | |
| 理解為 | Understood as | Understanding chips |
| 同時搜尋 | Also searching | Expanded aliases |
| 為何符合 | Why it matched | Signals |
| 來源摘錄 | Source excerpts | Extractive evidence; never "AI answer" |
| 跨語言符合 | Matched across languages | |
| 混合檢索 | Hybrid | Only when embeddings are active |
| 關鍵字＋概念 | Keyword + concepts | Lexical mode; never call it semantic |
| 人工整理 | Curated | Solid edges and confirmed fields |
| AI 推論，待確認 | AI-inferred, unconfirmed | Dashed edges, pencil fields |
| AI 建議 | AI suggestion | In the wizard |
| 官方課名 | Official course name | Badge |
| 示範 | Demo | Top-bar badge |
| 合成示範內容 | Synthetic demo content | Banner and badge |
| 模擬 | Simulated | Features that pretend to connect to DYU systems |
| 未啟用 | Not enabled | LLM features |
| 校內分享 | DYU members only | License card in the wizard |
| 校內 | DYU internal | Access badge |
| 私人 | Private | |
| 收藏 | Collection(s) | Verb: 儲存到收藏 / Save to collection |
| 分享筆記 | Share a note | Contribution |
| 投稿 | Submission | |
| 審核 | Review | |
| 知識地圖 | Concept Atlas | |
| 課程覆蓋 | Coverage | Insights screen |
| 我的空間 | My Space | |

---

## 2. Shell and navigation

| Key | zh-TW | en |
| --- | --- | --- |
| app.name | 大葉知識導航 | DYU Knowledge Navigator |
| app.tagline | 跨課程、跨學期、跨系所，找到大葉的知識。 | Find DYU knowledge across courses, semesters and departments. |
| nav.search | 搜尋 | Search |
| nav.explore | 探索 | Explore |
| nav.contribute | 分享筆記 | Share a note |
| nav.myspace | 我的空間 | My Space |
| nav.review | 審核 | Review |
| nav.coverage | 課程覆蓋 | Coverage |
| nav.label | 主要導覽 | Main navigation |
| tab.search / explore / contribute / me | 搜尋／探索／分享／我的 | Search / Explore / Share / Mine |
| quick.label | 搜尋概念或課程 | Search concepts or courses |
| quick.kbd | / | / |
| lang.label | 介面語言 | Interface language |
| lang.zh / lang.en | 中 / EN | 中 / EN |
| persona.menu | 切換示範身分 | Switch demo persona |
| persona.settings | 示範身分設定 | Persona settings |
| demo.badge | 示範 | Demo |
| demo.badgeTitle | 這是學生競賽原型。點這裡看哪些是真的、哪些是模擬的。 | This is a student competition prototype. See what is real and what is simulated. |
| footer.note | 大葉知識導航｜學生競賽原型，非大葉大學官方服務。 | DYU Knowledge Navigator · Student competition prototype, not an official Da-Yeh University service. |
| footer.about / settings / sources | 關於此示範／設定／資料來源與授權 | About this demo / Settings / Sources and licenses |
| crumb.home | 首頁 | Home |

**Personas** (Settings and the persona menu):

| Id | zh-TW | en |
| --- | --- | --- |
| P-LIN | 林同學（虛構）・半導體學程 三年級，學生 | Lin (fictional) · Semiconductor program, year 3, student |
| P-LINH | Linh（虛構）・國際學生，英文介面 | Linh (fictional) · International student, English interface |
| P-CHEN | 陳同學（虛構）・會計與資訊管理學系 二年級 | Chen (fictional) · Accounting and Information Management, year 2 |
| P-WANG | 王同學（虛構）・電機系 二年級，修「電子學(一)」 | Wang (fictional) · Electrical Engineering, year 2, enrolled in Electronics I |
| P-REV | 審核人員（虛構）・圖書館，可核准投稿 | Reviewer (fictional) · Library, can approve submissions |
| P-COORD | 課程規劃（虛構）・教務處（模擬），可看全校課程覆蓋 | Coordinator (fictional) · Academic Affairs (simulated), can view university-wide coverage |
| P-GUEST | 訪客・未登入，只看公開資源 | Guest · Not signed in, public resources only |

---

## 3. Home

| Key | zh-TW | en |
| --- | --- | --- |
| home.title | 找到大葉的知識，／不必先知道它在哪裡。 | Find DYU knowledge / without knowing where it lives. |
| home.lead | 用概念搜尋全校的課程教材與學生筆記。跨課程、跨學期、跨系所，直接打開在第幾張投影片、第幾頁。 | Search course materials and student notes across DYU by concept. Across courses, semesters and departments, opening at the exact slide or page. |
| home.hint | 中英文皆可 | Chinese or English |
| home.stats | 36 份資源，19 門課程，5 個學期 | 36 resources, 19 courses, 5 semesters |
| home.try | 試試看 | Try |
| home.try.1–4 | 照片太暗、對比度低／調整分錄 練習／MOSFET 臨界電壓推導／how do diffusion models work | how to fix a dark low-contrast photo / adjusting entries practice / MOSFET threshold voltage derivation / 生成式 AI 怎麼產生圖片？ |
| home.atlas.title | 知識地圖 | Concept Atlas |
| home.atlas.sub | 從統計學的直方圖，到讓照片變清楚的直方圖等化 | From the histogram in Statistics to histogram equalization in image processing |
| home.atlas.open | 開啟知識地圖 | Open the Concept Atlas |
| home.colleges | 依學院探索 | Explore by college |
| home.colleges.all | 全部 39 個系所學程 | All 39 departments and programs |
| home.recent | 最近分享 | Recently shared |
| home.browseAll | 瀏覽全部資源 | Browse all resources |
| home.about.title | 關於這個示範 | About this demo |
| home.about.body | 這是學生競賽的原型，不是大葉大學的官方服務。課程名稱來自大葉大學與教育部大學選才的公開資料；教材是作者撰寫的原創筆記與合成示範內容，開放教材只提供連結，每一份都有標示。 | This is a student competition prototype, not an official Da-Yeh University service. Course names come from public DYU and Ministry of Education (ColleGo) data. The materials are original notes and synthetic demo content written by the author; open textbooks appear only as links. Every item is labeled. |
| home.about.link | 看看哪些功能是真的 | See which features are real |
| home.recent.empty | 還沒有新的分享。你可以分享第一份筆記。 | Nothing shared yet. You can share the first note. |

Each interface shows one example in the other language, so every homepage shows a cross-language search. The eight examples were tested (DEMO_STRATEGY.md §6); change them only after re-running the harness.

---

## 4. Search

### Field, mode and understanding
| Key | zh-TW | en |
| --- | --- | --- |
| search.placeholder | 用自己的話問，或輸入概念、課程 | Ask in your own words, or type a concept or course |
| search.submit | 搜尋 | Search |
| search.clear | 清除 | Clear |
| mode.hybrid | 混合檢索：語意＋關鍵字 | Hybrid: semantic + keyword |
| mode.hybridReady (Home) | 混合檢索已就緒：語意＋關鍵字 | Hybrid search ready: semantic + keyword |
| mode.lexical | 關鍵字＋概念 | Keyword + concepts |
| mode.loading | 語意模型下載中 {pct}% | Semantic model downloading {pct}% |
| mode.loadingNow | 目前使用關鍵字＋概念 | Using keywords + concepts |
| mode.loadingHint (Home) | 可以先搜尋 | You can search now |
| mode.failed | 關鍵字＋概念（語意模型無法載入） | Keyword + concepts (semantic model unavailable) |
| mode.off | 關鍵字＋概念（已關閉語意模型） | Keyword + concepts (semantic model turned off) |
| mode.reranked (screen reader) | 結果已依語意更新 | Results updated with semantic ranking |
| understand.label | 理解為 | Understood as |
| understand.concept | 概念 | Concept |
| understand.need | 需求 | Need |
| understand.need.derivation | 推導，含數學式 | Derivation, with math |
| understand.need.intro | 入門 | Introduction |
| understand.need.practice | 練習 | Practice |
| understand.also | 同時搜尋：{aliases} | Also searching: {aliases} |
| understand.remove | 移除「{chip}」 | Remove "{chip}" |
| understand.langSet | 已依你的問題設定語言篩選。 | Language filter set from your question. |

### Filters and header
| Key | zh-TW | en |
| --- | --- | --- |
| filter.unit | 學院／系所 | College / department |
| filter.course | 課程 | Course |
| filter.semester | 學期 | Semester |
| filter.type | 類型 | Type |
| filter.language | 語言 | Language |
| filter.provenance | 來源類型 | Source type |
| filter.access | 存取 | Access |
| filter.search | 篩選選項 | Filter options |
| filter.clearAll | 清除篩選 | Clear filters |
| filter.sheet (phone) | 篩選 | Filters |
| filter.apply (phone) | 顯示 {n} 份資源 | Show {n} resources |
| type.slides / note / handout / lab / glossary / oer / book | 投影片／筆記／講義／實驗講義／術語表／開放教材／教科書 | Slides / Note / Handout / Lab handout / Glossary / Open textbook / Textbook |
| lang.zhName / enName | 中文／English | Chinese / English |
| lang.content.zh (meta row: the resource's language) | 中文 | Chinese |
| lang.content.en | 英文 | English |
| lang.content.mixed | 中英 | Chinese and English |
| results.count | {r} 份資源，{p} 段符合 | {r} resources, {p} matching passages |
| results.browseCount | 全部 {r} 份資源 | All {r} resources |
| results.group.resource / passage | 依資源／依段落 | By resource / By passage |
| results.sort.relevance / semester / title | 依相關性／依學期（新到舊）／依標題 | Most relevant / Newest semester / Title |
| results.more | 顯示另外 {n} 份資源 | Show {n} more resources |
| results.moreMatches | 另有 {n} 處符合 | {n} more matches |

### Result row and badges
| Key | zh-TW | en |
| --- | --- | --- |
| ref.slide | 投影片 {n} | Slide {n} |
| ref.page | 第 {n} 頁 | p. {n} |
| ref.of (after slide or page, when the total is known) | / {total} | of {total} |
| ref.section | 第 {n} 節 | Section {n} |
| why.label | 為何符合 | Why it matched |
| why.concept | 概念 {name} | Concept {name} |
| why.term | 詞 {term} | Term {term} |
| why.symbol | 符號 {symbol} | Symbol {symbol} |
| why.meaning | 語意相近 | Similar meaning |
| why.crossLang | 跨語言符合 | Matched across languages |
| meta.studentNote | 學生筆記：{author} | Student note: {author} |
| meta.instructor | 授課：{instructor} | Lecturer: {instructor} |
| prov.official_public | 官方公開資料 | Official public data |
| prov.open_licensed | 開放授權 | Open licensed |
| prov.original_demo | 作者原創 | Original demo |
| prov.synthetic_demo | 合成示範 | Synthetic demo |
| prov.simulated_integration | 模擬串接 | Simulated integration |
| prov.bibliographic | 書目資料 | Bibliographic record |
| access.dyu_internal | 校內 | DYU internal |
| access.course_restricted | 修課限定 | Course restricted |
| access.private | 私人 | Private |
| badge.xlang | 跨語言符合 | Matched across languages |
| badge.linkOnly | 僅提供連結 | Link only |
| badge.officialCourse | 官方課名 | Official course name |
| badge.aiInferred | AI 推論，待確認 | AI-inferred, unconfirmed |
| badge.curated | 人工整理 | Curated |
| action.save / cite / similar | 儲存／引用／相似 | Save / Cite / Similar |
| action.saveToCollection | 儲存到收藏 | Save to collection |
| toast.saved | 已儲存到「{collection}」 | Saved to "{collection}" |
| toast.citeCopied | 已複製引用 | Citation copied |
| stub.restricted | 僅限「{course}」修課學生閱讀（示範）。內容不會出現在摘錄或來源摘錄中。 | Only students enrolled in {course} can read this (demo). Its content never appears in excerpts or source excerpts. |
| stub.request | 申請閱讀（模擬） | Request access (simulated) |

Badge labels are the short forms of the DATA_SCHEMA.md display labels (which stay the long forms for banners and tooltips). License badges show the license id as is: CC BY 4.0, CC BY-NC 4.0, CC BY-SA 4.0, CC BY-NC-SA 4.0, 校內分享 / DYU members only.

### Source excerpts (evidence panel)
| Key | zh-TW | en |
| --- | --- | --- |
| evidence.title | 來源摘錄 | Source excerpts |
| evidence.note | 擷取自 {n} 份來源的原文，非 AI 生成 | Quoted from {n} sources, not AI-generated |
| evidence.noteLang | 擷取自 {n} 份來源的中文原文，非 AI 生成 | Quoted in Chinese from {n} sources, not AI-generated |
| evidence.sources | 來源 | Sources |
| evidence.copy | 複製 | Copy |
| evidence.keyTerms | 重要詞彙 | Key terms |
| evidence.llmOff | 由 AI 撰寫的說明在此示範中未啟用。 | English explanations written by AI are turned off in this demo. |
| evidence.expand / collapse | 展開／收合 | Show more / Show less |
| concept.card.def | 作者撰寫的定義。 | Definition written by the author. |
| concept.card.prereq | 先備概念 | Prerequisites |
| concept.card.parts (concept card: curated part_of children) | 包含 | Includes |
| taught.title | 在這些課程教授 | Taught in |
| taught.note | 課程與概念的對應由作者依課名整理，尚未核對課綱。 | Course–concept links were compiled by the author from course names and have not been checked against syllabi. |

`evidence.llmOff` appears only in the English interface, under the key-terms table (artboard SearchEN).

### States
| Key | zh-TW | en |
| --- | --- | --- |
| state.loading.banner | 目前使用關鍵字＋概念，語意模型下載中 {pct}%。下載完成後結果會重新排序一次。 | Using keyword + concepts while the semantic model downloads ({pct}%). Results re-rank once when it is ready. |
| state.weak.title | 沒有足夠的來源回答這個問題 | Not enough sources to answer this |
| state.weak.body | 「{q}」沒有找到相符的段落。目前的示範教材只涵蓋 {c} 個學院的 {n} 門課程。 | No passages matched "{q}". The demo material currently covers only {n} courses in {c} colleges. |
| state.weak.semOff | 語意搜尋尚未啟用。啟用後，用日常說法提問通常更容易找到答案。 | Semantic search is off. Turning it on usually helps with questions in everyday words. |
| state.weak.semOn | 啟用語意搜尋（約 135 MB） | Turn on semantic search (about 135 MB) |
| state.weak.semFailed | 語意模型無法載入，現在只用關鍵字＋概念搜尋；用日常說法提問可能找不到答案。 | The semantic model could not load, so search uses keywords and concepts only; everyday wording may find nothing. |
| state.weak.semSettings | 到設定查看 | Open Settings |
| state.weak.related | 相關概念 | Related concepts |
| state.weak.browse | 瀏覽全部資源 | Browse all resources |
| state.weak.contribute | 分享相關的筆記 | Share a related note |
| state.weak.evidence | 來源摘錄在證據不足時不顯示。 | Source excerpts are hidden when the evidence is insufficient. |
| state.noFilterResults | 沒有符合這些篩選的資源。 | No resources match these filters. |
| state.guestEmpty | 沒有可公開的結果。登入後可能看到更多（模擬）。 | No public results. Signing in may show more (simulated). |
| state.permissionNote | 權限在檢索之前套用：沒有權限的內容不會被比對，也不會出現在摘錄、篩選數量或來源摘錄中。示範版的權限在瀏覽器內執行，只用於合成資料。 | Permissions apply before retrieval: content you cannot access is never matched, and never appears in excerpts, filter counts or source excerpts. In this demo, permissions run in the browser and apply only to synthetic data. |
| state.dataError | 無法載入資料檔。請重新整理頁面。 | The data files could not be loaded. Reload the page. |
| browse.popular | 熱門概念 | Popular concepts |
| palette.concepts / courses / recent | 概念／課程／最近的搜尋 | Concepts / Courses / Recent searches |
| palette.hints | ↑↓ 選擇　Enter 開啟　/ 隨時開啟 | ↑↓ Select  Enter Open  / Open anytime |
| palette.empty | 沒有符合的概念或課程。按 Enter 搜尋全文。 | No matching concepts or courses. Press Enter to search all text. |

---

## 5. Resource viewer

| Key | zh-TW | en |
| --- | --- | --- |
| viewer.back | 返回搜尋結果 | Back to results |
| viewer.context | 搜尋「{q}」在這份文件有 {n} 處符合 | "{q}" matches {n} places in this document |
| viewer.matchPos | 符合 {i} / {n} | Match {i} of {n} |
| viewer.prevMatch / nextMatch | 上一個符合／下一個符合 | Previous match / Next match |
| viewer.banner.synthetic | 合成示範內容，非官方課程教材。 | Synthetic demo content. Not official course material. |
| viewer.banner.syntheticDetail | 「{course}」是大葉大學真實課名（{source}），這份投影片由作者撰寫，授課教師為虛構。 | {course} is a real DYU course name ({source}). The author wrote these slides; the instructor is fictional. |
| viewer.banner.source (examples) | 教育部大學選才，2026 年 10 月／多媒體數位內容學程 113 學年課程規劃 | ColleGo, Oct 2026 / Multimedia Digital Content curriculum, 113 intake |
| viewer.figureCaption | 圖：{caption} | Figure: {caption} |
| viewer.save / cite / more | 儲存到收藏／引用／更多 | Save to collection / Cite / More |
| viewer.slideOf | {n} / {total} | {n} / {total} |
| viewer.zoom | 縮放 | Zoom |
| viewer.findInDoc | 在這份文件中搜尋 | Search in this document |
| viewer.fullscreen | 全螢幕 | Full screen |
| viewer.cite.title | 引用這張投影片 | Cite this slide |
| viewer.cite.titlePage | 引用這一頁 | Cite this page |
| viewer.cite.copy | 複製 | Copy |
| viewer.cite.text (R37 example) | 示範教師 A。〈影像增強：直方圖與直方圖等化〉，投影片 8。數位影像處理（114-2，示範資料）。大葉知識導航。CC BY 4.0。 | Demo Lecturer A. "影像增強：直方圖與直方圖等化" [Image enhancement: histograms and histogram equalization], slide 8. Digital Image Processing (114-2, demo data). DYU Knowledge Navigator. CC BY 4.0. |
| viewer.tab.info / rights / related | 資訊／來源與授權／相關 | Info / Source and license / Related |
| viewer.why | 為何符合你的搜尋 | Why it matched your search |
| viewer.concepts | 本資源的概念 | Concepts in this resource |
| viewer.field.status.verified | 已查證 | Verified |
| viewer.field.status.curated | 由作者標註並確認 | Tagged and confirmed by the author |
| viewer.field.status.confirmed | 由投稿者確認 | Confirmed by the contributor |
| viewer.field.status.ai | AI 推論，待確認 | AI-inferred, unconfirmed |
| viewer.field.status.unverified | 未查證 | Unverified |
| viewer.restricted | 此資源僅限「{course}」修課學生閱讀（示範）。 | Only students enrolled in {course} can read this resource (demo). |
| viewer.linkOnly.title | 這份資源只提供連結 | This resource is available as a link only |
| viewer.linkOnly.body | 依照授權條款，大葉知識導航不收錄它的內容，也不把它用於 AI。 | Under its terms, DYU Knowledge Navigator does not store its content or use it with AI. |
| viewer.linkOnly.open | 開啟 {publisher} | Open {publisher} |
| viewer.linkOnly.library | 在大葉圖書館查詢 | Search the DYU Library |
| viewer.missingPage | 找不到第 {n} 頁，這份文件共 {total} 頁。 | Page {n} does not exist. This document has {total} pages. |
| viewer.toPage1 | 回到第 1 頁 | Go to page 1 |

---

## 6. Explore and Course

| Key | zh-TW | en |
| --- | --- | --- |
| explore.title | 探索學院、系所與課程 | Explore colleges, departments and courses |
| explore.sub | 7 個學院與 6 個非學院單位，共 45 個單位。名稱取自大葉大學學術單位總覽。 | 7 colleges and 6 units outside colleges, 45 units in all. Names come from DYU's official overview of academic units. |
| explore.filter | 篩選系所或課程 | Filter departments or courses |
| explore.col.colleges | 學院 | Colleges |
| explore.col.units | {college}的系所與學程 | Departments and programs in {college} |
| explore.unit.withResources | {n} 門課有示範資源 | {n} courses with demo resources |
| explore.unit.none | 尚無示範資源 | No demo resources yet |
| explore.unit.facts | {c} 門課，其中 {d} 門有示範資源，共 {r} 份（含學程共用的術語表），涵蓋 {k} 個概念。 | {c} courses, {d} with demo resources: {r} resources (including the program's shared glossary) covering {k} concepts. |
| explore.unit.search | 搜尋這個學程的資源 | Search this program's resources |
| explore.unit.coverage | 查看課程概念覆蓋 | View concept coverage |
| explore.table.course / year / resources / concepts | 課程／年級／示範資源／涵蓋概念（依課名整理） | Course / Year / Demo resources / Concepts (from course names) |
| explore.year.unlisted | 未標示 | Not listed |
| explore.yearNote | 年級取自課程地圖；「未標示」表示來源沒有列出年級。開課學期與教材為示範資料。 | Years come from the course map; "Not listed" means the source gives no year. Semesters and materials are demo data. |
| explore.empty | 這個系所還沒有示範資源。 | This department has no demo resources yet. |
| explore.noMatch | 沒有符合的系所或課程 | No matching departments or courses |
| course.tab.overview / resources / concepts / relations | 總覽／資源／概念／課程關係 | Overview / Resources / Concepts / Course relations |
| course.search | 搜尋這門課的資源 | Search this course's resources |
| course.share | 分享這門課的筆記 | Share a note for this course |
| course.timeline | 依學期排列的資源 | Resources by semester |
| course.timeline.sub | {n} 份資源，跨 {s} 個學期 | {n} resources across {s} semesters |
| course.simNote | 開課學期與授課教師為示範資料，不代表這門課在該學期實際開設。真實資料需要教師同意分享後才會出現。 | Semesters and instructors are demo data and do not mean the course ran that semester. Real material would appear only after instructors agree to share it. |
| course.concepts | 這門課涵蓋的概念 | Concepts this course covers |
| course.concepts.note | 由作者依課名整理，尚未核對課綱。 | Compiled by the author from course names; not checked against the syllabus. |
| course.rel.official | 官方課程地圖的順序 | Order in the official course map |
| course.rel.officialNote | 依年級順序排列，並非課綱明訂的先修規定。 | Ordered by year; not a prerequisite rule stated in the syllabus. |
| course.rel.noOfficial | 來源沒有列出這門課的年級或前後順序，所以這裡不顯示官方順序。 | The source lists no year or order for this course, so no official order is shown. |
| course.rel.ai | 依共同概念計算的相關課程，待確認 | Related courses by shared concepts (computed, unconfirmed) |
| course.rel.shared | {unit}，共同概念 {n} 個 | {unit}, {n} shared concepts |
| course.rel.sharedList | {unit}，共同概念 {n} 個：{concepts} | {unit}, {n} shared concepts: {concepts} |
| course.rel.aiNote | 依兩門課整理出的共同概念計算，不是先修規定。 | Computed from concepts both courses cover; not a prerequisite rule. |
| course.empty | 這門課還沒有示範資源。 | This course has no demo resources yet. |
| course.source | 課名與年級：教育部大學選才 ColleGo {code}（{date} 更新） | Course name and year: Ministry of Education ColleGo {code} (updated {date}) |
| course.sourceCurriculum | 課名：{unit} {year} 學年課程規劃（{host}） | Course name: {unit} curriculum, {year} intake ({host}) |
| course.yearUnknown | 年級：來源未標示 | Year: not stated in the source |
| unit.enWorking | （英文為暫譯） | (working translation) |

---

## 7. Concept Atlas

| Key | zh-TW | en |
| --- | --- | --- |
| atlas.name | 知識地圖 | Concept Atlas |
| concept.provenance | 定義由作者撰寫，{level}概念，領域：{domain} | Definition written by the author · {level} concept · Domain: {domain} |
| concept.level.intro / mid / adv | 入門／中階／進階 | Introductory / Intermediate / Advanced |
| concept.aliases | 別名 | Also called |
| concept.search | 搜尋這個概念 | Search this concept |
| concept.save | 儲存 | Save |
| graph.title | 概念關係 | Concept relations |
| graph.depth1 / depth2 | 1 層／2 層 | 1 step / 2 steps |
| graph.hint | 箭頭由先備概念指向後續概念；卡片下方是教授它的學院 | Arrows run from prerequisite to next concept; each card names the college that teaches it |
| graph.partOf | 屬於 | Part of |
| graph.here | 你在這裡 | You are here |
| legend.curated | 人工整理 | Curated |
| legend.ai | AI 推論，待確認 | AI-inferred, unconfirmed |
| legend.related | 相關（作者整理） | Related (curated) |
| relation.title | 選取的關聯 | Selected relation |
| relation.ai.body | 相似度 {score}（示意），依據 {n} 段同時提到兩者的段落。審核人員確認後才會改為實線。 | Similarity {score} (illustrative), based on {n} passages that mention both. It becomes a solid line only after a reviewer confirms it. |
| relation.ai.pending (until the build computes it) | 示意：分數與依據段落由建置版依概念描述的向量計算，這裡尚未計算。審核人員確認後才會改為實線。 | Illustrative: the build computes the score and evidence passages from concept-description vectors; not computed here. A reviewer must confirm it before it turns solid. |
| relation.evidence | 查看依據 | View evidence |
| relation.report | 回報錯誤 | Report an error |
| path.title | 學習路徑 | Learning path |
| path.sub | 先備概念依順序排列，附上教授它們的課程 | Prerequisites in order, with the courses that teach them |
| concept.resources | 相關資源 | Related resources |
| concept.empty | 還沒有整理這個概念的關係。 | Relations for this concept have not been compiled yet. |
| graph.listView (phone) | 先備概念／延伸概念／相關概念 | Prerequisites / Extensions / Related concepts |

---

## 8. Contribution wizard

| Key | zh-TW | en |
| --- | --- | --- |
| contrib.title | 分享筆記 | Share a note |
| contrib.lead | 把你自己寫的筆記分享給之後修課的同學。送出後由審核人員檢查，核准後才會出現在搜尋結果。 | Share notes you wrote with students who take the course after you. A reviewer checks every submission; it appears in search only after approval. |
| contrib.simBadge | 示範：檔案只存在這個瀏覽器 | Demo: files stay in this browser |
| contrib.stepOf | 步驟 {n} / 6 | Step {n} of 6 |
| step.1 / 1.sub | 上傳／PDF、Markdown 或純文字 | Upload / PDF, Markdown or plain text |
| step.2 / 2.sub | 擷取內容／擷取的文字 | Extract / Extracted text |
| step.3 / 3.sub | AI 建議／概念、課程、類型與語言 | AI suggestions / Concepts, course, type and language |
| step.4 / 4.sub | 確認資訊／標題、學期與描述 | Confirm details / Title, semester and description |
| step.5 / 5.sub | 授權與分享／由你選擇授權與可見範圍 | License and sharing / You choose the license and who can see it |
| step.6 / 6.sub | 檢查並送出／相似內容檢查與摘要 | Check and submit / Similarity check and summary |
| upload.drop | 把檔案拖到這裡，或選擇檔案 | Drop a file here, or choose one |
| upload.limits | PDF、MD、TXT，最大 10 MB。掃描的 PDF 無法擷取文字。 | PDF, MD or TXT, up to 10 MB. Scanned PDFs have no extractable text. |
| upload.sample | 使用範例檔案 | Use the sample file |
| upload.extract | 擷取內容 | Extract text |
| upload.err.type | 只能上傳 PDF、MD 或 TXT 檔案。 | Only PDF, MD or TXT files can be uploaded. |
| upload.err.size | 檔案超過 10 MB。請壓縮或分成幾份。 | The file is larger than 10 MB. Compress it or split it. |
| upload.err.scanned | 這份 PDF 沒有可擷取的文字，可能是掃描檔。請上傳有文字的版本。 | This PDF has no extractable text; it may be a scan. Upload a version with text. |
| extract.summary | {p} 頁，{w} 字，偵測到 {m} 個數學式 | {p} pages, {w} characters, {m} formulas detected |
| extract.summaryNoMath | {p} 頁，{w} 字 | {p} pages, {w} characters |
| extract.mathWarning | 這份 PDF 裡的數學式可能無法正確擷取。筆記裡公式很多的話，建議改傳 Markdown 或文字檔，並用 $…$ 標示公式。 | Formulas in this PDF may not extract correctly. If your note has many formulas, upload Markdown or text instead, with formulas marked as $…$. |
| extract.pageNote | 第 {i} 頁，共 {p} 頁。這段文字會被切成段落並建立索引。 | Page {i} of {p}. This text will be split into passages and indexed. |
| suggest.title | 確認這份筆記的主題 | Confirm what this note covers |
| suggest.privacy | 建議都在你的瀏覽器內產生：概念詞表比對，以及語意模型就緒時的語意比對與相似內容檢查。檔案不會傳到外部服務。 | Suggestions are made in your browser: glossary matching and, when the semantic model is ready, matching by meaning and the similarity check. Your file is not sent to any outside service. |
| suggest.licenseLater | 授權、可見範圍與原創聲明在第 5 步由你決定。 | You decide the license, visibility and originality statement in step 5. |
| suggest.concepts | 概念 | Concepts |
| suggest.alias | 依別名比對 | Matched by alias |
| suggest.semantic | 語意相似 | Similar meaning |
| suggest.acceptAll | 全部接受 | Accept all |
| suggest.addConcept | 加入其他概念，例如：MOS 電容 | Add another concept, e.g. MOS capacitor |
| suggest.course | 課程 | Course |
| suggest.searchCourse | 搜尋其他課程 | Search other courses |
| suggest.aiLabel | 詞表比對 {score} | Glossary match {score} |
| suggest.aliasCount | 依別名比對・出現 {n} 次 | Dictionary match · {n} mentions |
| suggest.courseShared | 依共同概念建議・{n} 個 | Suggested from {n} shared concepts |
| suggest.illustrative | 示意 | Illustrative |
| suggest.type / lang | 類型／語言 | Type / Language |
| suggest.langBasis | 依字元比例判斷 | Based on character ratio |
| suggest.next | 確認並繼續 | Confirm and continue |
| confirm.title | 標題 | Title |
| confirm.semester | 學期 | Semester |
| confirm.desc | 描述（選填） | Description (optional) |
| license.title | 選擇授權與分享範圍 | Choose a license and who can see it |
| license.note | 這一步只由你決定：沒有預設選項，AI 也不會建議授權。 | Only you decide this step. Nothing is preselected, and AI does not suggest a license. |
| license.ccby | CC BY 4.0・任何人都可以使用與改作，需標示你的名字。・全校與訪客都能搜尋到 | CC BY 4.0 · Anyone may use and adapt it with your name credited. · Searchable by DYU and guests |
| license.ccbync | CC BY-NC 4.0・可以使用與改作，需標示你的名字，不可用於商業用途。・全校與訪客都能搜尋到 | CC BY-NC 4.0 · Use and adaptation allowed with credit, non-commercial only. · Searchable by DYU and guests |
| license.internal | 校內分享・只有登入的大葉成員看得到，保留所有權利。・只有登入的大葉成員能搜尋到 | DYU members only · Visible only to signed-in DYU members; all rights reserved. · Searchable only by signed-in DYU members |
| license.private | 私人・只有你看得到，不會出現在別人的搜尋結果。・只有你 | Private · Only you can see it; it never appears in others' results. · Only you |
| license.displayName | 顯示名稱 | Display name |
| license.displayNameHint | 會顯示在你的筆記上。可以改用暱稱；學號永遠不會顯示。 | Shown on your note. You can use a nickname; your student ID is never shown. |
| attest.title | 聲明 | Statements |
| attest.1 | 這是我自己寫的筆記，沒有大量複製投影片、教科書或考題。 | I wrote this note myself and did not copy large parts of slides, textbooks or exams. |
| attest.2 | 內容沒有考試題目、作業解答或其他人的個人資料。 | It contains no exam questions, assignment solutions or other people's personal data. |
| attest.3 | 我了解審核人員可能修正描述資料或退回投稿，被檢舉的內容可能先下架。 | I understand a reviewer may correct the details or return the submission, and reported content may be hidden first. |
| attest.required | 請勾選全部 3 項聲明 | Tick all 3 statements |
| license.required | 請選擇授權 | Choose a license |
| license.withdraw | 你可以隨時撤回，筆記會立即從搜尋中移除。已依 CC 授權被他人取得的副本，撤回後無法收回。 | You can withdraw at any time and the note leaves search immediately. Copies others already obtained under a CC license cannot be recalled. |
| license.externalAI | 這個示範版本不會把任何內容送到外部 AI。若未來啟用，非商業授權（NC）與校內內容也不會送出。 | This demo sends nothing to outside AI services. If that is ever enabled, NC-licensed and DYU-only content will still not be sent. |
| license.next | 下一步：檢查並送出 | Next: check and submit |
| check.similar | 相似內容檢查 | Similarity check |
| check.similarNote | 相似度 0.92 以上才標示為疑似重複；最後由審核人員判斷。 | Only similarity of 0.92 or higher is flagged as a possible duplicate; a reviewer makes the final call. |
| check.related / dup | 相關／疑似重複 | Related / Possible duplicate |
| check.flags | 提醒審核人員 | Flags for the reviewer |
| check.flag.exam | 含考題關鍵字：{words} | Contains exam keywords: {words} |
| check.summary | 投稿摘要 | Submission summary |
| check.submit | 送出審核 | Submit for review |
| done.title | 已送出審核 | Submitted for review |
| done.timeline | 已送出 → 審核中 → 可被搜尋 | Submitted → In review → Searchable |
| done.toMySpace / toSearch | 到我的空間查看／回到搜尋 | View in My Space / Back to search |
| nav.back / next | 上一步／下一步 | Back / Next |

---

## 9. Review

| Key | zh-TW | en |
| --- | --- | --- |
| review.title | 審核投稿 | Review submissions |
| review.note | 學生投稿在核准前不會出現在搜尋結果。審核人員身分為模擬。 | Student submissions stay out of search until approved. The reviewer identity is simulated. |
| review.tab.pending / approved / rejected / reports | 待審核 {n}／已核准／已退回／檢舉 | Pending {n} / Approved / Returned / Reports |
| review.queue | 待審核投稿 | Pending submissions |
| review.preview | 內容預覽 | Content preview |
| review.attestSummary | 投稿者聲明：原創、無考題與個資、了解審核規則，{n} 項皆已勾選。 | Contributor statements: original, no exams or personal data, understands review rules. All {n} ticked. |
| review.meta | 描述資料 | Details |
| review.meta.field / student / ai | 欄位／學生確認的值／系統建議 | Field / Confirmed by student / System suggestion |
| review.meta.licenseAi | 不提供：由學生決定 | None: the student decides |
| review.meta.none | 無（學生填寫） | None (student entered) |
| review.similar | 相似內容檢查 | Similarity check |
| review.similar.passage / where / score / verdict | 最相似的段落／位置／相似度／判斷 | Most similar passage / Location / Similarity / Verdict |
| review.similar.placeholder | 語意模型未就緒，所以這裡的相似度以 TF-IDF 計算；0.92 以上標示為疑似重複，最後由你判斷。 | The semantic model was not ready, so similarity here is TF-IDF; 0.92 or more is flagged as a possible duplicate. You make the final call. |
| review.similar.notRun | 這份示範投稿是預先放入的，沒有執行相似內容檢查。 | This demo submission was preloaded, so no similarity check was run. |
| review.queue.topSim | 最高相似 {score}（示意） | Top similarity {score} (illustrative) |
| review.checklist | 審核清單 | Review checklist |
| review.check.1 | 描述資料正確，系統建議已核對 | Details are correct; system suggestions checked |
| review.check.2 | 授權與內容相符 | License matches the content |
| review.check.3 | 看起來是投稿者自己的作品 | Appears to be the contributor's own work |
| review.check.4 | 沒有考題、答案或作業解答 | No exam questions, answers or assignment solutions |
| review.check.5 | 沒有個人資料 | No personal data |
| review.check.6 | 第三方圖片或引文已移除或有授權 | Third-party images or quotes removed or licensed |
| review.reject | 退回 | Return |
| review.rejectReason | 退回原因 | Reason for returning |
| review.reasons | 可能含考題或解答／大量複製他人內容／含個人資料／描述資料需要修正／其他 | May contain exam questions or answers / Copies others' work substantially / Contains personal data / Details need correcting / Other |
| review.approveNote | 核准後會立即加入索引，可被搜尋 | Approving adds it to the index immediately, so it becomes searchable |
| review.approve | 核准並加入索引 | Approve and index |
| review.checklistCount | 已完成 {done} / 6 項 | {done} of 6 checked |
| review.toast.approved | 已核准並加入索引 | Approved and indexed |
| review.toast.returned | 已退回，投稿者會在「我的空間」看到原因 | Returned. The contributor sees the reason in My Space. |
| review.empty | 目前沒有待審核的投稿。 | No submissions are waiting for review. |
| review.desktopOnly | 請在電腦上審核 | Review on a computer |

---

## 10. My Space

| Key | zh-TW | en |
| --- | --- | --- |
| me.title | 我的空間 | My Space |
| me.collections | 收藏 | Collections |
| me.newCollection | 新增收藏 | New collection |
| me.history | 搜尋紀錄 | Search history |
| me.submissions | 我的投稿 | My submissions |
| me.localNote | 收藏只存在這個瀏覽器（示範）。 | Collections stay in this browser (demo). |
| me.due | 到期日 {date} | Due {date} |
| me.overdue | 已過期 | Overdue |
| me.items | {n} 個項目 | {n} items |
| me.private | 只有你看得到 | Only you can see this |
| me.edit / changeDue | 編輯／變更到期日 | Edit / Change due date |
| me.todo | 待辦 | To-do |
| me.addTodo | 新增待辦 | Add a to-do |
| me.saved | 收藏的段落 | Saved passages |
| me.addNote | 加上筆記 | Add a note |
| me.remove | 從收藏移除 | Remove from collection |
| me.sub.status | 已送出／審核中／可被搜尋／已退回 | Submitted / In review / Searchable / Returned |
| me.sub.withdraw | 撤回投稿 | Withdraw submission |
| me.recent | 最近的搜尋 | Recent searches |
| me.empty | 從搜尋結果按「儲存」，把段落收進這裡。 | Press "Save" on a search result to collect passages here. |
| me.emptyAction | 前往搜尋 | Go to search |
| me.collectionEmpty | 這個收藏還沒有段落。從搜尋結果加入。 | This collection is empty. Add passages from search results. |

Seeded collections (P-CHEN, demo reset):
- 期末專題：照片前處理 / Final project: preparing the photos (due 2027-01-11; to-do list).
- 統計學(一) 複習 / Statistics I review.
- 會計：調整分錄 / Accounting: adjusting entries.

---

## 11. Insights (coverage)

| Key | zh-TW | en |
| --- | --- | --- |
| cov.title | 課程概念覆蓋 | Curriculum concept coverage |
| cov.lead | 每格是該課程裡談到這個概念的資源數量，可看出教材缺口與課程間的重疊。 | Each cell counts the resources in a course that cover a concept, showing gaps and overlaps between courses. |
| cov.banner | 依示範資料計算。這張表只呈現教材分布，不代表教學品質或行政效率。課程與概念的對應由作者依課名整理，尚未核對課綱。 | Calculated from demo data. The table shows how materials are distributed; it says nothing about teaching quality or administrative efficiency. Course–concept links were compiled by the author from course names and have not been checked against syllabi. |
| cov.filter.unit / sem / access | 系所／學期／存取 | Department / Semester / Access |
| cov.legend.1 / 2 / 3 | 1 份／2 份／3 份以上 | 1 / 2 / 3 or more |
| cov.legend.zero | 0：有對應但沒有資源 | 0: linked but no resources |
| cov.legend.found | 教材中出現，未列入課程對應 | Found in course materials; not in the course map |
| cov.legend.none | —：未對應 | —: not linked |
| cov.permissionNote | 依你的權限計算：修課限定的資源不計入。 | Counted with your permissions: course-restricted resources are not included. |
| cov.hiddenInCourse | 另有 {n} 份修課限定資源，不計入 | {n} course-restricted resource(s) not counted |
| cov.filter.scope | 範圍：全校示範資料 | Scope: all demo data |
| cov.gaps.concepts | 有對應但沒有資源的概念 | Linked concepts with no resources |
| cov.gaps.courses | 尚無示範資源的課程 | Courses with no demo resources |
| cov.pending | {course}；{n} 份學生筆記待審核 | {course}; {n} student note pending review |
| cov.table.dataImage | 資料、影像與統計（跨學院） | Data, images and statistics (across colleges) |
| cov.table.devices | 半導體元件 | Semiconductor devices |
| cov.desktopOnly | 請在電腦上查看完整表格 | View the full table on a computer |

---

## 12. Settings

| Key | zh-TW | en |
| --- | --- | --- |
| set.title | 設定 | Settings |
| set.sections | 語言／示範身分／語意搜尋／AI 說明／資料與隱私／無障礙 | Language / Demo persona / Semantic search / AI explanations / Data and privacy / Accessibility |
| set.lang.ui | 介面語言 | Interface language |
| set.lang.uiHint | 所有頁面、按鈕與提示都會切換。 | Every page, button and hint switches. |
| set.lang.results | 結果語言偏好 | Preferred result language |
| set.lang.resultsHint | 跨語言符合的結果仍會顯示。 | Cross-language matches still appear. |
| set.lang.any | 不限 | Any |
| set.persona.hint | 切換身分會改變你能看到的資源與可用的功能。這些身分皆為虛構。 | Switching persona changes which resources and features you can use. All personas are fictional. |
| set.reset | 重設示範資料 | Reset demo data |
| set.resetHint | 清除投稿、收藏與搜尋紀錄，回到示範的初始狀態。 | Clears submissions, collections and search history, returning the demo to its starting state. |
| set.resetConfirm | 確定要重設？投稿、收藏與搜尋紀錄都會清除。 | Reset? Submissions, collections and search history will be cleared. |
| set.sem.hint | 多語言語意模型在你的瀏覽器裡執行，查詢不會離開這台裝置。 | The multilingual semantic model runs in your browser; your queries do not leave this device. |
| set.sem.ready | 已就緒：multilingual-e5-small | Ready: multilingual-e5-small |
| set.sem.size | 約 135 MB，已下載並快取在這個瀏覽器 | About 135 MB, downloaded and cached in this browser |
| set.sem.loading | 下載中 {pct}% | Downloading {pct}% |
| set.sem.failed | 無法載入語意模型。搜尋改用關鍵字＋概念。 | The semantic model could not load. Search uses keyword + concepts. |
| set.sem.retry / clear | 重新下載／清除快取 | Download again / Clear cache |
| set.sem.lexicalOnly | 只用關鍵字＋概念 | Use keyword + concepts only |
| set.sem.lexicalHint | 測試或比較用。關閉語意模型後，搜尋狀態會顯示「關鍵字＋概念」。 | For testing or comparison. With the model off, the search status shows "Keyword + concepts". |
| set.ai.title | 以 AI 解釋來源 | Explain sources with AI |
| set.ai.hint | 用大型語言模型根據搜尋到的來源寫出說明。 | Uses a large language model to write explanations from the sources found. |
| set.ai.off | 此示範版本未啟用。來源摘錄只擷取原文，不需要外部 AI 服務。 | Not enabled in this demo. Source excerpts quote the original text and need no outside AI service. |
| set.data.hint | 收藏、搜尋紀錄與投稿都只存在這個瀏覽器。示範不使用分析或追蹤工具。 | Collections, search history and submissions stay in this browser. The demo uses no analytics or tracking. |
| set.data.history / collections | 清除搜尋紀錄／清除收藏 | Clear search history / Clear collections |
| set.a11y.motion | 減少動態效果 | Reduce motion |
| set.a11y.size | 文字大小：標準／大 | Text size: Standard / Large |

---

## 13. About this demo

| Key | zh-TW | en |
| --- | --- | --- |
| about.title | 關於此示範 | About this demo |
| about.lead | 大葉知識導航是學生參加大葉大學與 D∞ 學院 AI 智慧校園創新應用競賽的原型。它示範學生如何用概念搜尋全校的課程教材、直接打開在正確的頁面，以及如何把自己的筆記分享出去、經過審核後留在學校。它不是大葉大學的官方服務。 | DYU Knowledge Navigator is a student prototype for the Da-Yeh University × D∞ Academy "My AI Smart Campus Innovative Application Competition". It shows how students could search course materials across the university by concept, open them at the right page, and share their own notes so that, after review, the knowledge stays at DYU. It is not an official Da-Yeh University service. |
| about.amber | 看到琥珀色標示的內容，就是合成或模擬的示範資料。 | Anything marked in amber is synthetic or simulated demo data. |
| about.table | 哪些是真的，哪些是模擬的 | What is real and what is simulated |
| about.col.feature / status / how | 功能／狀態／說明 | Feature / Status / How it works |
| about.status.real / sim / off | 真實運作／模擬／未啟用 | Real / Simulated / Not enabled |
| about.how | 搜尋怎麼運作 | How search works |
| about.sources | 資料來源與授權 | Data sources and licenses |
| about.sources.units | 學院、系所與課程名稱：大葉大學學術單位總覽、教育部大學選才 ColleGo，每筆都附查閱日期。 | College, department and course names: DYU's overview of academic units and the Ministry of Education's ColleGo, each with the date it was checked. |
| about.sources.materials | 教材：作者撰寫的合成示範內容與原創筆記，授權依各資源標示（CC BY 4.0 或 CC BY-NC 4.0）。沒有收錄任何教師的真實教材，也沒有收錄教科書內文。 | Materials: synthetic demo content and original notes written by the author, under the license each resource shows (CC BY 4.0 or CC BY-NC 4.0). No real lecturer material and no textbook text is included. |
| about.sources.openstax | OpenStax 教科書只提供連結與作者撰寫的簡介，因為 OpenStax 不允許未經許可把它的書匯入生成式 AI 產品；商業教科書只有書目紀錄。 | OpenStax textbooks appear only as a link with a description written by the author, because OpenStax does not allow its books to be ingested into generative AI offerings without permission. Commercial textbooks have a bibliographic record only. |
| about.sources.people | 授課教師與學生身分皆為虛構；合成教材不代表任何教師的實際授課內容。 | Instructors and students are fictional. Synthetic materials do not represent any instructor's actual teaching. |
| about.privacy | 隱私 | Privacy |
| about.privacy.body | 沒有帳號、分析或追蹤工具。搜尋、收藏與投稿都只存在你的瀏覽器，可在設定中清除。字型由 Google Fonts 載入；語意模型在第一次使用時由 Hugging Face 下載，執行元件隨網站一起提供。查詢內容不會送出。 | No accounts, analytics or tracking. Searches, collections and submissions stay in your browser and can be cleared in Settings. Fonts load from Google Fonts; the semantic model downloads from Hugging Face on first use, and its runtime is served with the site. Your queries are never sent. |
| about.participant | 參賽者 | Participant |
| about.participant.body | Izzudin Priyambodo，大葉大學電機工程學系（個人參賽） | Izzudin Priyambodo, Department of Electrical Engineering, Da-Yeh University (individual entry) |
| about.enforcement | 這個原型的權限規則在你的瀏覽器內執行：所有示範資料（包括「修課限定」與「校內」的合成替代品）都會下載到瀏覽器，所以它不是安全邊界。正式的校園部署必須在伺服器端套用權限，讓沒有權限的內容根本不會傳到瀏覽器。 | In this prototype, permission rules run in your browser: all demo data, including the synthetic "Course restricted" and "DYU internal" stand-ins, is downloaded to it, so this is not a security boundary. A real campus deployment must enforce permissions on a server, so that text a user may not read never reaches their browser. |
| error.title | 這個頁面發生錯誤 | Something went wrong on this page |
| error.body | 頁面沒有正確顯示。你的收藏與投稿仍存在這個瀏覽器，可以重新整理，或回到首頁繼續。 | This page could not be shown. Your collections and submissions are still in this browser. Reload the page, or go back to the home page. |
| error.reload | 重新整理 | Reload |
| error.home | 回到首頁 | Go to the home page |
| error.detail | 錯誤訊息 | Error message |

**Real or simulated table** (11 rows; keep the order):

| Feature (zh / en) | Status | How it works (zh / en) |
| --- | --- | --- |
| 多語言語意搜尋 / Multilingual semantic search | Real | 瀏覽器內的 multilingual-e5-small 模型，查詢不會離開你的裝置 / The multilingual-e5-small model in your browser; queries never leave your device |
| 關鍵字搜尋、概念擴充與融合排序 / Keyword search, concept expansion and rank fusion | Real | BM25 加上中英概念詞表，結果以融合排序合併 / BM25 plus the bilingual concept glossary, merged by rank fusion |
| 「理解為」與「為何符合」 / "Understood as" and "Why it matched" | Real | 依規則與計算結果顯示，不是 AI 生成的文字 / Shown from rules and scores, not AI-generated text |
| 來源摘錄 / Source excerpts | Real | 只擷取原文句子，並標示來源與頁碼 / Quotes original sentences only, with source and page |
| 投稿的文字擷取、概念建議與相似內容檢查 / Text extraction, concept suggestions and similarity check for submissions | Real | 在瀏覽器內完成，檔案不會上傳；概念建議來自中英概念詞表，語意模型就緒時也依語意建議概念，並檢查重複 / Done in the browser; files are not uploaded. Suggestions come from the bilingual concept glossary and, when the semantic model is ready, also by meaning; the duplicate check uses the same model |
| AI 推論的概念關聯 / AI-inferred concept relations | Not enabled | 已設計，但示範資料中沒有；畫面上的概念關聯都由作者整理 / Designed, but not in the demo data; every concept relation shown was curated by the author |
| 登入、角色與身分 / Sign-in, roles and identity | Simulated | 以虛構身分切換，不連接學校帳號 / Switch between fictional personas; no university accounts |
| 教學平台串接與教師分享 / LMS connection and instructor sharing | Simulated | 以「模擬串接」標示，沒有連接任何學校系統 / Labeled "simulated connection"; not connected to any DYU system |
| 申請閱讀與通知 / Access requests and notifications | Simulated | 只顯示流程，不會送出任何申請 / Shows the flow only; nothing is sent |
| 資料保存 / Data storage | Simulated | 收藏與投稿只存在這個瀏覽器，可在設定中清除 / Collections and submissions stay in this browser and can be cleared in Settings |
| AI 生成的說明 / AI-written explanations | Not enabled | 競賽版本未啟用，不使用外部 AI 服務 / Not enabled in the competition version; no outside AI services are used |

The permission rule (applied before retrieval, in the browser for this demo) is explained in the 搜尋怎麼運作 / How search works section, using `state.permissionNote`.


---

## 14. Phone-only strings (artboards MobileHome, MobileSearch, MobileViewer, MobileContribute)

| Key | zh-TW | en |
| --- | --- | --- |
| search.placeholderShort | 用自己的話問問題 | Ask in your own words |
| mode.hybridShort | 混合檢索 | Hybrid |
| mode.hybridReadyShort | 混合檢索已就緒，中英文皆可 | Hybrid search ready. Chinese or English. |
| evidence.noteShort | {n} 句，非 AI 生成 | {n} sentences, not AI-generated |
| evidence.expandAll | 展開全部摘錄 | Show all excerpts |
| viewer.touchHint | 左右滑動換頁，雙指縮放 | Swipe to change slides; pinch to zoom |
| viewer.sheet.title | 資訊與授權 | Info and license |
| viewer.sheet.more | 上滑查看全部 | Swipe up for more |
| suggest.leadShort | 以下建議由概念詞表比對產生；語意搜尋啟用時，也會依語意建議。請確認或修改。授權在第 5 步由你決定。 | These suggestions come from the concept glossary and, when semantic search is on, from the semantic model: confirm or change them. You choose the license in step 5. |
| suggest.meaning | 依語意：第 {p} 頁相似度 {score} | By meaning: page {p}, similarity {score} |
| suggest.meaning.note | 標示「依語意」的建議來自語意搜尋模型：文中不必出現詞表用語，但可能有誤，請逐一確認。 | Suggestions marked "by meaning" come from the semantic search model: they don't need the glossary's words, but they can be wrong, so check each one. |
| suggest.meaning.busy | 正在用語意模型比對內容與概念… | Comparing the content with the concepts by meaning… |
| suggest.meaning.none | 語意模型沒有找到夠接近的概念。 | The semantic model found no concept close enough. |
| suggest.meaning.loading | 語意模型載入中，完成後會加上依語意的建議。 | The semantic model is loading; suggestions by meaning will be added when it is ready. |
| suggest.meaning.failed | 語意模型無法載入，只顯示詞表比對的建議。 | The semantic model could not load, so only glossary suggestions are shown. |
| suggest.meaning.off | 啟用語意搜尋後，也會依內容的意思建議概念（文中不必出現詞表用語）。 | With semantic search on, concepts are also suggested by meaning, even when the glossary's words don't appear. |
| review.meta.byGlossary | 詞表：{concepts} | Glossary: {concepts} |
| review.meta.byMeaning | 依語意：{concepts} | By meaning: {concepts} |
| suggest.accept | 接受{concept} | Accept {concept} |
| suggest.reject | 移除 | Remove |

---

## 15. Accessibility labels (not visible)

| Key | zh-TW | en |
| --- | --- | --- |
| a11y.skip | 跳到主要內容 | Skip to main content |
| a11y.results | 搜尋結果 | Search results |
| a11y.resultPos | 第 {i} 筆，共 {n} 筆 | Result {i} of {n} |
| a11y.meter | 語意相近程度：{n} / 4 | Meaning similarity: {n} of 4 |
| a11y.highlight | 符合的文字 | Matching text |
| a11y.graph | {concept} 的概念關係圖。以下列表提供相同資訊。 | Concept relations for {concept}. The list below gives the same information. |
| a11y.edge.curated | {from} 是 {to} 的先備概念（人工整理） | {from} is a prerequisite of {to} (curated) |
| a11y.edge.ai | {from} 與 {to} 可能相關（AI 推論，待確認） | {from} may be related to {to} (AI-inferred, unconfirmed) |
| a11y.slideCanvas | 投影片 {n}：{title} | Slide {n}: {title} |
| a11y.close | 關閉 | Close |
| a11y.menu | 開啟選單 | Open menu |
| a11y.newTab | （在新分頁開啟） | (opens in a new tab) |

---

## Build additions (D-71)

Strings the build needed that the Phase 4 tables did not have. Same voice rules as §1.

| Key | zh-TW | en |
| --- | --- | --- |
| viewer.cite.format (citation built from the record; slide or page in {ref}) | {person}。〈{title}〉，{ref}。{course}（{semester}，示範資料）。大葉知識導航。{license}。 | {person}. "{title}" [{titleEn}], {ref}. {course} ({semester}, demo data). DYU Knowledge Navigator. {license}. |
| viewer.cite.ref.slide | 投影片 {n} | slide {n} |
| viewer.cite.ref.page | 第 {n} 頁 | p. {n} |
| viewer.cite.copied | 已複製引用 | Citation copied |
| viewer.count.slide | 投影片 {n} 張 | {n} slides |
| viewer.count.page | 共 {n} 頁 | {n} pages |
| viewer.internalOnly | 此資源僅限大葉成員閱讀（示範）。登入後可能看得到（模擬）。 | Only DYU members can read this resource (demo). Signing in may show it (simulated). |
| viewer.field.course | 課程 | Course |
| viewer.field.unit | 系所 | Department |
| viewer.field.semester | 學期 | Semester |
| viewer.field.person | 作者 | Author |
| viewer.field.type | 類型 | Type |
| viewer.field.lang | 語言 | Language |
| viewer.field.license | 授權 | License |
| viewer.field.access | 存取 | Access |
| viewer.field.source | 來源 | Source |
| viewer.field.aiUse | 可送外部 AI | May go to outside AI |
| viewer.field.ingest | 可建立索引 | May be indexed |
| viewer.yes / no | 是／否 | Yes / No |
| viewer.related.none | 還沒有共用概念的其他資源。 | No other resources share a concept yet. |
| viewer.related.shared | 共用概念：{concepts} | Shared concepts: {concepts} |
| viewer.matches.none | 這份文件沒有符合「{q}」的段落。 | No passage in this document matches "{q}". |
| viewer.find.count | {n} 處 | {n} found |
| viewer.notFound | 找不到這份資源。 | This resource could not be found. |
| type.slides.unit / page.unit | 投影片／頁 | Slides / Pages |
| results.passageMore | 顯示另外 {n} 段 | Show {n} more passages |
| evidence.noteOne | 擷取自 1 份來源的原文，非 AI 生成 | Quoted from 1 source, not AI-generated |
| evidence.noteLangOne | 擷取自 1 份來源的中文原文，非 AI 生成 | Quoted in Chinese from 1 source, not AI-generated |
| sem.consent.title | 用日常說法搜尋：要啟用語意搜尋嗎？ | Search in everyday words: turn on semantic search? |
| sem.consent.body | 語意搜尋比對的是意思，不只是字詞，所以用日常說法提問也找得到教材：例如「電晶體開關的門檻電壓要怎麼算？」會找到講「臨界電壓」的實驗講義與練習。模型約 135 MB，只下載一次並存在這個瀏覽器；載入後這個分頁約需 1 GB 記憶體。查詢不會離開你的裝置。不啟用仍可用關鍵字＋概念搜尋，但日常說法的問題常常找不到。 | Semantic search matches meaning, not just words, so everyday questions can find the right material: for example, 「電晶體開關的門檻電壓要怎麼算？」 finds lab notes and exercises on threshold voltage (臨界電壓). The model is about 135 MB, downloaded once and kept in this browser; once loaded, this tab needs about 1 GB of memory. Your queries never leave your device. Without it, keyword + concept search still works, but everyday wording often finds nothing. |
| sem.consent.accept | 下載並啟用（約 135 MB） | Download and turn on (about 135 MB) |
| sem.consent.later | 先不要 | Not now |
| mode.preparing | 語意模型載入中 | Loading the semantic model |
| set.sem.preparing | 載入中（已在這個瀏覽器） | Loading (already in this browser) |
| set.sem.notEnabled | 尚未啟用。啟用後會下載約 135 MB。 | Not turned on. Turning it on downloads about 135 MB. |
| set.sem.enable | 啟用語意搜尋 | Turn on semantic search |
| action.saved | 已儲存 | Saved |
| license.allRights (license badge for ALL-RIGHTS-RESERVED) | 保留所有權利 | All rights reserved |
| explore.source | 名稱：大葉大學學術單位總覽（{date} 查閱） | Name: DYU overview of academic units (checked {date}) |
| explore.other | 其他（院外單位） | Other units (outside colleges) |
| explore.count | {n} 個單位 | {n} units |
| explore.zhOnly | 總覽只有中文名稱 | The overview gives Chinese names only |
| course.sourceSyllabus | 課名：大葉大學課程大綱（{semester}，{host}） | Course name: DYU syllabus ({semester}, {host}) |
| course.resourcesCount | {n} 份 | {n} |
| course.conceptRow | {n} 份資源 | {n} resources |
| course.rel.basis.numbered_series | 官方課程清單中的編號系列 | Numbered series in the official course list |
| course.rel.basis.year_order | 官方課程地圖的年級順序（非先修規定） | Year order in the official course map (not a stated prerequisite) |
| course.rel.none | 還沒有可顯示的課程關係。 | No course relations to show yet. |
| concept.notFound | 找不到這個概念。 | This concept could not be found. |
| course.notFound | 找不到這門課程。 | This course could not be found. |
| concept.symbols | 符號 | Symbols |
| graph.more | 另外 {n} 個 | {n} more |
| graph.related | 相關 | Related |
| graph.aiNone | 示範資料目前沒有 AI 推論的概念關聯；畫面上的關聯都由作者整理。 | The demo data has no AI-inferred concept links; every link shown was curated by the author. |
| path.empty | 這個概念沒有先備概念。 | This concept has no prerequisites. |
| path.here | 你在這裡 | You are here |
| domain.semiconductor_devices | 半導體元件 | Semiconductor devices |
| domain.thin_film_process | 薄膜製程 | Thin-film processes |
| domain.accounting | 會計 | Accounting |
| domain.image_processing | 影像處理 | Image processing |
| domain.data | 資料分析 | Data analysis |
| domain.design | 設計 | Design |
| domain.mathematics | 數學 | Mathematics |
| domain.ai | 人工智慧 | Artificial intelligence |
| wiz.step.1–6 | 上傳／擷取內容／建議標籤／確認資訊／授權與分享／檢查並送出 | Upload / Extract / Suggested tags / Confirm details / License and sharing / Check and submit |
| wiz.confirmContinue | 確認並繼續 | Confirm and continue |
| wiz.submit | 送出審核 | Submit for review |
| wiz.needConcept | 請至少保留一個概念，並選擇課程 | Keep at least one concept and choose a course |
| wiz.needTitle | 請填寫標題並選擇學期 | Enter a title and choose a semester |
| wiz.needLicense | 請選擇授權 | Choose a license |
| wiz.extracting | 正在擷取文字… | Extracting the text… |
| wiz.summary | 投稿摘要 | Submission summary |
| wiz.noFile | 請先選擇檔案 | Choose a file first |
| dup.title | 相似內容檢查 | Similar content check |
| dup.flag | 疑似重複 | Possible duplicate |
| dup.ok | 不同 | Different |
| dup.none | 沒有相似度 0.92 以上的段落。 | No passage is 0.92 similar or more. |
| dup.semantic | 依語意向量計算（multilingual-e5-small）。0.97 以上才標示為疑似重複（同主題的不同筆記約 0.91–0.93）；最後由審核人員判斷。 | Computed with semantic vectors (multilingual-e5-small). 0.97 or more is flagged as a possible duplicate (different notes on the same topic score about 0.91–0.93); the reviewer decides. |
| flag.exam | 含考題關鍵字：{words} | Contains exam keywords: {words} |
| flag.none | 沒有偵測到考題關鍵字 | No exam keywords found |
| review.notReviewer | 只有審核人員可以使用這個頁面。請在設定切換成「審核人員（虛構）」。 | Only reviewers can use this page. Switch to "Reviewer (fictional)" in Settings. |
| review.status.pending / approved / rejected | 待審核／已核准／已退回 | Pending / Approved / Returned |
| review.attest.ok | 投稿者已勾選 3 項聲明 | The contributor ticked all 3 statements |
| review.reasonRequired | 退回時請選擇原因 | Choose a reason to return it |
| set.resetDone | 已重設示範資料 | Demo data reset |
| suggest.langPct | 中文字 {pct}% | Chinese characters {pct}% |
| home.statsFmt (computed from the data; replaces the fixed home.stats) | {r} 份資源，{c} 門課程，{s} 個學期 | {r} resources, {c} courses, {s} semesters |
| home.collegeRow | {u} 個單位・{c} 門課有示範資源 | {u} units · {c} courses with demo resources |
| understand.removed | 已移除：{names} | Removed: {names} |
| understand.restore | 還原 | Restore |
| me.seed.final | 期末專題：照片前處理 | Final project: preparing the photos |
| me.seed.stats | 統計學(一) 複習 | Statistics I review |
| me.seed.acct | 會計：調整分錄 | Accounting: adjusting entries |
| me.seed.todo.1–3 | 讀完直方圖等化的投影片／用 Python 跑一次直方圖等化／比較 RGB 與 HSV 等化的結果 | Read the histogram-equalization slides / Run histogram equalization once in Python / Compare equalizing RGB and HSV |
| me.noteSave | 儲存筆記 | Save note |
| me.historyEmpty | 還沒有搜尋紀錄。 | No searches yet. |
| me.subEmpty | 你還沒有投稿。 | You have not shared anything yet. |
| me.newName | 新的收藏 | New collection |
| cov.notCoordinator | 只有課程協調人員可以使用這個頁面。請在設定切換成「協調人員（虛構）」。 | Only the coordinator can use this page. Switch to "Coordinator (fictional)" in Settings. |
| cov.cellList | {course} × {concept}：{n} 份 | {course} × {concept}: {n} |
| app.notFound | 找不到這個頁面。 | This page could not be found. |
| app.toHome | 回到首頁 | Back to home |
| action.cancel | 取消 | Cancel |
| access.public | 公開 | Public |
| cov.access.all | 全部可見資源 | All visible resources |
| cov.scopeUnit | 範圍：{unit} | Scope: {unit} |
| cov.scopeAll | 全校 | Whole university |
| cov.noColumns | 這個範圍內沒有這張表的課程。 | No course in this table belongs to this scope. |
| me.name | 收藏名稱 | Collection name |
| me.noDue | 沒有到期日 | No due date |
| me.clearDue | 清除到期日 | Clear due date |
| set.a11y.sizeLabel | 文字大小 | Text size |
| set.a11y.sizeStd / sizeLarge | 標準／大 | Standard / Large |
| set.data.confirm | 確定要清除？無法復原。 | Clear it? This cannot be undone. |
| set.data.cleared | 已清除 | Cleared |
| about.how.1–5 | 理解問題：連結概念、判斷語言與學期／先依你的權限篩選資源／關鍵字（BM25）與語意向量各找一次，再融合排序（RRF）／證據門檻：沒有概念、詞或足夠相近的段落就不列出／摘錄來源原句，不生成文字 | Understand the question: link concepts, detect language and semester / Filter resources by your permissions first / Search once by keywords (BM25) and once by meaning, then fuse the rankings (RRF) / Evidence check: nothing is listed without a concept, a word or a close enough passage / Quote source sentences; nothing is generated |
