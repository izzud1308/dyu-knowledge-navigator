# Retrieval test results (third-run-approved)

Corpus: 35 resources, 226 passages, including submissions R38, R35. Mode: **keyword + concept** (BM25 + alias expansion). The embedding leg was not run.

Checks passed: **2 / 2**

## Q22 · contribution (R35) before/after

- Query: `MOSFET 次臨界 基體效應 筆記` · persona P-LIN
- Understood: concepts 金氧半場效電晶體、基體效應; types note; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)
- Restricted stubs (metadata only): R14

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R15 電子學(二)｜期中複習指引 | 第 4 頁 / 4 「自我檢查清單」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 2 | 概念 金氧半場效電晶體 (MOSFET)、基體效應 (Body effect)；詞 效應、體效、mosfet、基體 |
| 2 | R04 臨界電壓練習題 | 第 1 頁 / 3 「Problems 1–2」 | en | 電子學(二)｜電機工程學系｜工學院 | 3 | 概念 金氧半場效電晶體 (MOSFET)、基體效應 (Body effect)；詞 效應、mosfet、臨界、體效；跨語言 |
| 3 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 1 / 14 「本章目標」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 14 | 概念 金氧半場效電晶體 (MOSFET)、基體效應 (Body effect)；詞 效應、臨界、體效、mosfet |
| 4 | R35 MOSFET 次臨界導通與基體效應筆記 | 第 3 頁 / 3 「兩者的關係」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 3 | 概念 基體效應 (Body effect)；詞 次臨、效應、體效、基體；type |
| 5 | R03 電子學(二)｜MOSFET 臨界電壓推導筆記 | 第 4 頁 / 4 「基體效應的例子」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 4 | 概念 基體效應 (Body effect)；詞 效應、體效、基體、臨界；type |
| 6 | R22 MOSFET 臨界電壓一頁摘要 | 第 2 頁 / 2 「The formula in one line」 | en | 半導體元件物理｜半導體學士學位學程｜工學院 | 2 | 概念 基體效應 (Body effect)；詞 效應、臨界、mosfet、體效；跨語言；type |
| 7 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 2 頁 / 4 「元件與電路」 | mixed | 外部開放資源 | 1 | 概念 基體效應 (Body effect)；詞 次臨、效應、臨界、體效 |
| 8 | R13 電子電路學實驗｜MOSFET 特性曲線量測 | 第 1 頁 / 5 「實驗目的」 | zh-Hant | 電子電路學實驗｜電機工程學系｜工學院 | 5 | 概念 金氧半場效電晶體 (MOSFET)；詞 mosfet、臨界 |

Source excerpts:
- 「MOSFET 工作區與電流方程式、臨界電壓與基體效應、小訊號模型、共源極與共汲極放大器、CMOS 反相器。」 — R15 page 1
- 「理解 MOS 電容在不同閘極電壓下的三種狀態，推導 MOSFET 的臨界電壓（threshold voltage，亦稱閾值電壓），並說明基體效應。」 — R01 slide 1
- 「基體效應改變的是臨界電壓，也會改變次臨界區的電流大小。」 — R35 page 3
- 「An n-channel MOSFET has $V_{T0} = 0.6$ V, $\gamma = 0.5\ \mathrm{V^{1/2}}$ and $2\phi_F = 0.8$ V.」 — R04 page 1

## C-IMG2 · candidate: image (plain language)

- Query: `照片太暗、對比度很低，怎麼讓細節變清楚？` · persona P-CHEN
- Understood: concepts 影像增強; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.20)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 3 / 12 「灰階影像與像素值」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 12 | 概念 影像增強 (Image enhancement)；詞 對比、細節、讓細、比度 |
| 2 | R38 用 Python 讓太暗的照片變清楚：直方圖等化實作筆記 | 第 3 頁 / 3 「結果與注意事項」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 3 | 概念 影像增強 (Image enhancement)；詞 清楚、對比、變清、照片 |
| 3 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 4 頁 / 4 「什麼時候用哪一種？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 4 | 概念 影像增強 (Image enhancement)；詞 對比、照片、比度、片太 |
| 4 | R30 色彩學｜色彩模型 RGB、CMYK 與 HSV | 投影片 6 / 10 「只調亮度、不改變顏色」 | zh-Hant | 色彩學｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 4 | 詞 照片、對比 |
| 5 | R18 工程數學｜傅立葉級數與傅立葉轉換 | 投影片 10 / 12 「應用：訊號與影像處理中的濾波」 | zh-Hant | 工程數學｜半導體學士學位學程｜工學院 | 1 | 詞 細節 |
| 6 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 7 / 10 「分布的形狀」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 1 | 詞 清楚 |
| 7 | R23 初級會計(一)｜會計恆等式與借貸法則 | 投影片 3 / 12 「交易對恆等式的影響」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 3 |  |
| 8 | R10 濺鍍製程參數筆記 | 第 1 頁 / 3 「參數與薄膜品質」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 3 |  |

Source excerpts:
- 「影像增強（image enhancement）就是把原本的灰階重新對應到新的灰階，讓細節更容易被看見。」 — R37 slide 3
- 「相鄰區域的亮度差太小，人眼就分辨不出細節，這種情況稱為對比度不足。」 — R37 slide 2
- 「整張照片太暗、對比度低：先試直方圖等化。」 — R31 page 4

Checks: ✅ gate passes · ✅ ≥ 2 colleges in top 5 (got 3: COL-DA, COL-MGT, COL-ENG)

## Q23 · contribution (R38) before/after approval (defined after run 2)

- Query: `Python 直方圖等化 照片太暗` · persona P-CHEN
- Understood: concepts Python 資料處理、直方圖等化; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R38 用 Python 讓太暗的照片變清楚：直方圖等化實作筆記 | 第 1 頁 / 3 「為什麼要做」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 3 | 概念 Python 資料處理 (Data processing with Python)、直方圖等化 (Histogram equalization)；詞 照片、太暗、python、片太 |
| 2 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 1 頁 / 4 「直方圖等化」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 4 | 概念 直方圖等化 (Histogram equalization)；詞 直方、圖等、等化、方圖 |
| 3 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 1 / 12 「本週目標」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 12 | 概念 直方圖等化 (Histogram equalization)；詞 直方、方圖、圖等、等化 |
| 4 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 3 / 10 「資料清理」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 10 | 概念 Python 資料處理 (Data processing with Python)；詞 python |
| 5 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 5 / 10 「直方圖」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 10 | 詞 直方、方圖 |
| 6 | R30 色彩學｜色彩模型 RGB、CMYK 與 HSV | 投影片 6 / 10 「只調亮度、不改變顏色」 | zh-Hant | 色彩學｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 1 | 詞 照片 |
| 7 | R28 會計資訊系統｜交易循環與內部控制 | 投影片 2 / 10 「什麼是會計資訊系統」 | zh-Hant | 會計資訊系統｜會計與資訊管理學系｜管理學院 | 3 |  |
| 8 | R18 工程數學｜傅立葉級數與傅立葉轉換 | 投影片 11 / 12 「離散傅立葉轉換」 | zh-Hant | 工程數學｜半導體學士學位學程｜工學院 | 3 |  |

Source excerpts:
- 「用直方圖等化（histogram equalization）自動拉開亮度分布。」 — R37 slide 1
- 「我用「照片太暗」去搜尋，找到數位影像處理課的投影片，才知道這個方法叫直方圖等化。」 — R38 page 1
- 「整張照片太暗、對比度低：先試直方圖等化。」 — R31 page 4
- 「「人工智慧與Python」的期末專題要用一批晚上在校園拍的照片做分類，可是很多照片太暗，連我自己都看不清楚。」 — R38 page 1
