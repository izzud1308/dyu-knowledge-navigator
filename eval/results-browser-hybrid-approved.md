# Retrieval test results (browser-hybrid-approved)

Corpus: 35 resources, 226 passages, including submissions R38, R35. Mode: **hybrid** (BM25 + alias expansion + Xenova/multilingual-e5-small q8 embeddings, RRF k = 60, τ = 0.85)

Checks passed: **4 / 4**

## Q22 · contribution (R35) before/after

- Query: `MOSFET 次臨界 基體效應 筆記` · persona P-LIN
- Understood: concepts 金氧半場效電晶體、基體效應、次臨界導通; types note; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)
- Restricted stubs (metadata only): R14

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R35 MOSFET 次臨界導通與基體效應筆記 | 第 3 頁 / 3 「兩者的關係」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 3 | 概念 基體效應 (Body effect)、次臨界導通 (Subthreshold conduction)；詞 mosfet；type |
| 2 | R03 電子學(二)｜MOSFET 臨界電壓推導筆記 | 第 4 頁 / 4 「基體效應的例子」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 4 | 概念 基體效應 (Body effect)；詞 臨界、mosfet；type |
| 3 | R22 MOSFET 臨界電壓一頁摘要 | 第 2 頁 / 2 「The formula in one line」 | en | 半導體元件物理｜半導體學士學位學程｜工學院 | 2 | 概念 基體效應 (Body effect)；詞 臨界、mosfet；跨語言；type |
| 4 | R15 電子學(二)｜期中複習指引 | 第 4 頁 / 4 「自我檢查清單」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 2 | 概念 金氧半場效電晶體 (MOSFET)、基體效應 (Body effect)；詞 臨界 |
| 5 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 14 / 14 「本章重點」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 14 | 概念 金氧半場效電晶體 (MOSFET)、基體效應 (Body effect)；詞 臨界 |
| 6 | R04 臨界電壓練習題 | 第 1 頁 / 3 「Problems 1–2」 | en | 電子學(二)｜電機工程學系｜工學院 | 3 | 概念 金氧半場效電晶體 (MOSFET)、基體效應 (Body effect)；詞 臨界；跨語言 |
| 7 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 2 頁 / 4 「元件與電路」 | mixed | 半導體學士學位學程（不屬於單一課程） | 1 | 概念 次臨界導通 (Subthreshold conduction)、基體效應 (Body effect) |
| 8 | R13 電子電路學實驗｜MOSFET 特性曲線量測 | 第 1 頁 / 5 「實驗目的」 | zh-Hant | 電子電路學實驗｜電機工程學系｜工學院 | 5 | 概念 金氧半場效電晶體 (MOSFET)；詞 臨界 |

Source excerpts:
- 「基體效應改變的是臨界電壓，也會改變次臨界區的電流大小。」 — R35 page 3
- 「次臨界擺幅 $S = \frac{kT}{q}\ln 10\left(1 + \frac{C_d}{C_{ox}}\right)$，室溫下理想值約 60 mV/dec。」 — R35 page 1
- 「能說明基體效應如何改變臨界電壓。」 — R15 page 4
- 「With a source-to-body bias, add the body-effect term $\gamma(\sqrt{2\phi_F + V_{SB}} - \sqrt{2\phi_F})$.」 — R22 page 2

## Q23 · contribution (R38) before/after approval (defined after run 2)

- Query: `Python 直方圖等化 照片太暗` · persona P-CHEN
- Understood: concepts Python 資料處理、直方圖等化; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R38 用 Python 讓太暗的照片變清楚：直方圖等化實作筆記 | 第 2 頁 / 3 「程式」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 3 | 概念 Python 資料處理 (Data processing with Python)；詞 照片、直方 |
| 2 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 1 / 12 「本週目標」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 12 | 概念 直方圖等化 (Histogram equalization)；詞 照片 |
| 3 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 1 頁 / 4 「直方圖等化」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 4 | 概念 直方圖等化 (Histogram equalization)；詞 照片 |
| 4 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 3 / 10 「資料清理」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 10 | 概念 Python 資料處理 (Data processing with Python) |
| 5 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 5 / 10 「直方圖」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 3 | 詞 直方 |
| 6 | R30 色彩學｜色彩模型 RGB、CMYK 與 HSV | 投影片 6 / 10 「只調亮度、不改變顏色」 | zh-Hant | 色彩學｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 3 | 詞 照片 |
| 7 | R32 生成式AI原理與應用｜擴散模型與 Transformer 入門 | 投影片 7 / 10 「限制」 | zh-Hant | 生成式AI原理與應用｜AI創新設計學士學位學程｜設計暨藝術學院 | 3 |  |
| 8 | R20 半導體製程與量測技術｜微影與蝕刻 | 投影片 5 / 12 「對準與疊對」 | zh-Hant | 半導體製程與量測技術｜電機工程學系｜工學院 | 1 |  |

Source excerpts:
- 「用 Python 讓太暗的照片變清楚：直方圖等化實作筆記」 — R38 page 1
- 「用直方圖等化（histogram equalization）自動拉開亮度分布。」 — R37 slide 1
- 「整張照片太暗、對比度低：先試直方圖等化。」 — R31 page 4
- 「我用「照片太暗」去搜尋，找到數位影像處理課的投影片，才知道這個方法叫直方圖等化。」 — R38 page 1

## Q24 · main demo query (= C-IMG2)

- Query: `照片太暗、對比度很低，怎麼讓細節變清楚？` · persona P-CHEN
- Understood: concepts 影像增強; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.34)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R38 用 Python 讓太暗的照片變清楚：直方圖等化實作筆記 | 第 3 頁 / 3 「結果與注意事項」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 3 | 概念 影像增強 (Image enhancement)；詞 清楚、對比、照片 |
| 2 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 2 / 12 「為什麼照片會灰灰暗暗？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 11 | 概念 影像增強 (Image enhancement)；詞 對比、照片、細節 |
| 3 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 4 頁 / 4 「什麼時候用哪一種？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 4 | 概念 影像增強 (Image enhancement)；詞 對比、照片 |
| 4 | R30 色彩學｜色彩模型 RGB、CMYK 與 HSV | 投影片 6 / 10 「只調亮度、不改變顏色」 | zh-Hant | 色彩學｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 2 | 詞 照片、對比 |
| 5 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 7 / 10 「分布的形狀」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 1 | 詞 清楚 |
| 6 | R20 半導體製程與量測技術｜微影與蝕刻 | 投影片 5 / 12 「對準與疊對」 | zh-Hant | 半導體製程與量測技術｜電機工程學系｜工學院 | 1 |  |
| 7 | R18 工程數學｜傅立葉級數與傅立葉轉換 | 投影片 10 / 12 「應用：訊號與影像處理中的濾波」 | zh-Hant | 工程數學｜半導體學士學位學程｜工學院 | 1 | 詞 細節 |

Source excerpts:
- 「相鄰區域的亮度差太小，人眼就分辨不出細節，這種情況稱為對比度不足。」 — R37 slide 2
- 「整張照片太暗、對比度低：先試直方圖等化。」 — R31 page 4

Checks: ✅ gate passes · ✅ R37 in top 3 (rank 2) · ✅ R31 in top 3 (rank 3) · ✅ source excerpts shown
