# Retrieval test results (browser-hybrid)

Corpus: 33 resources, 220 passages. Mode: **hybrid** (BM25 + alias expansion + Xenova/multilingual-e5-small q8 embeddings, RRF k = 60, τ = 0.85)

Checks passed: **116 / 124**

## Q01 · Brief query 1

- Query: `Find notes and lecture slides explaining MOSFET threshold voltage with mathematical derivations.` · persona P-LIN
- Understood: concepts 臨界電壓、金氧半場效電晶體; types slides, note; derivation true; language filter —; intro false
- Evidence gate: pass (coverage 0.19)
- Restricted stubs (metadata only): R14

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R03 電子學(二)｜MOSFET 臨界電壓推導筆記 | 第 1 頁 / 4 「MOSFET 的工作區」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 4 | 概念 金氧半場效電晶體 (MOSFET)、臨界電壓 (Threshold voltage)；詞 voltage、threshold；跨語言；type/derivation |
| 2 | R22 MOSFET 臨界電壓一頁摘要 | 第 1 頁 / 2 「What sets the threshold voltage」 | en | 半導體元件物理｜半導體學士學位學程｜工學院 | 2 | 概念 臨界電壓 (Threshold voltage)；詞 voltage、threshold、mosfet；type/derivation |
| 3 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 14 / 14 「本章重點」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 6 | 概念 金氧半場效電晶體 (MOSFET)、臨界電壓 (Threshold voltage)；詞 voltage、threshold；跨語言；type/derivation |
| 4 | R04 臨界電壓練習題 | 第 1 頁 / 3 「Problems 1–2」 | en | 電子學(二)｜電機工程學系｜工學院 | 3 | 概念 臨界電壓 (Threshold voltage)、金氧半場效電晶體 (MOSFET)；詞 threshold、voltage；derivation |
| 5 | R15 電子學(二)｜期中複習指引 | 第 4 頁 / 4 「自我檢查清單」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 2 | 概念 金氧半場效電晶體 (MOSFET)、臨界電壓 (Threshold voltage)；詞 voltage、threshold；跨語言 |
| 6 | R13 電子電路學實驗｜MOSFET 特性曲線量測 | 第 1 頁 / 5 「實驗目的」 | zh-Hant | 電子電路學實驗｜電機工程學系｜工學院 | 5 | 概念 金氧半場效電晶體 (MOSFET)、臨界電壓 (Threshold voltage)；詞 voltage、threshold；跨語言 |
| 7 | R16 Sedra & Smith《Microelectronic Circuits》 | 連結紀錄 | en | 全校共用（不屬於單一課程） | 1 | 概念 金氧半場效電晶體 (MOSFET) |
| 8 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 2 頁 / 4 「元件與電路」 | mixed | 半導體學士學位學程（不屬於單一課程） | 1 | 概念 臨界電壓 (Threshold voltage)；詞 voltage、threshold |

Source excerpts:
- 「理解 MOS 電容在不同閘極電壓下的三種狀態，推導 MOSFET 的臨界電壓（threshold voltage，亦稱閾值電壓），並說明基體效應。」 — R01 slide 1
- 「The threshold voltage is the gate voltage at which the surface of the p-type substrate reaches strong inversion, when the surface potential equals twice the Fermi potential.」 — R22 page 1
- 「Explain in one sentence why the threshold voltage rises with source-to-body bias.」 — R04 page 1
- 「MOS 電容依閘極電壓經歷累積、空乏與反轉；MOSFET 的臨界電壓由平帶電壓、$2\phi_F$ 與空乏電荷項組成；基體效應讓臨界電壓隨 $V_{SB}$ 上升。」 — R01 slide 14

Checks: ✅ R01 in top 3 (rank 3) · ❌ R01 best passage in 8/9/10 (got 14) · ✅ R03 in top 3 (rank 1) · ✅ R22 in top 5 (rank 2) · ✅ R26 not in top 10 (rank Infinity)

## Q02 · Brief query 2

- Query: `Find materials related to semiconductor doping.` · persona P-LIN
- Understood: concepts 摻雜; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R36 OpenStax《University Physics Volume 3》§9.6 Semiconductors and Doping | 連結紀錄 | en | 全校共用（不屬於單一課程） | 1 | 概念 摻雜 (Doping)；詞 semiconductor |
| 2 | R17 Neamen《Semiconductor Physics and Devices》 | 連結紀錄 | en | 全校共用（不屬於單一課程） | 1 | 概念 摻雜 (Doping)；詞 semiconductor |
| 3 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 1 頁 / 4 「元件物理」 | mixed | 半導體學士學位學程（不屬於單一課程） | 4 | 概念 摻雜 (Doping)；詞 semiconductor |
| 4 | R06 半導體物理｜摻雜與載子濃度 | 投影片 3 / 10 「施體與 n 型半導體」 | zh-Hant | 半導體物理｜電機工程學系｜工學院 | 10 | 概念 摻雜 (Doping)；詞 semiconductor；跨語言 |
| 5 | R22 MOSFET 臨界電壓一頁摘要 | 第 1 頁 / 2 「What sets the threshold voltage」 | en | 半導體元件物理｜半導體學士學位學程｜工學院 | 2 | 概念 摻雜 (Doping)；詞 semiconductor |
| 6 | R04 臨界電壓練習題 | 第 2 頁 / 3 「Problems 3–4」 | en | 電子學(二)｜電機工程學系｜工學院 | 1 | 概念 摻雜 (Doping) |
| 7 | R07 固態電子學｜摻雜濃度與費米能階筆記 | 第 3 頁 / 3 「容易錯的地方」 | zh-Hant | 固態電子學｜電機工程學系｜工學院 | 3 | 概念 摻雜 (Doping)；跨語言 |
| 8 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 5 / 14 「空乏」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 6 | 概念 摻雜 (Doping)；跨語言 |

Source excerpts:
- 「Open textbook section on semiconductors and doping (book licence CC BY 4.0).」 — R36 record 0
- 「Commercial textbook on semiconductor physics: energy bands, carrier statistics, doping and pn junctions.」 — R17 record 0
- 「以施體摻雜的矽是 n 型半導體，電子為多數載子。」 — R06 slide 3
- 「以受體摻雜的矽是 p 型半導體，電洞為多數載子。」 — R06 slide 4

Checks: ❌ R06 in top 3 (rank 4) · ❌ R07 in top 3 (rank 7)

## Q03 · Brief query 3

- Query: `Find introductory materials about financial accounting.` · persona P-CHEN
- Understood: concepts 財務報表; types —; derivation false; language filter —; intro true
- Evidence gate: pass (coverage 0.58)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R26 財務會計入門學習指南 | 第 3 頁 / 6 「The main financial statements」 | en | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 3 | 概念 財務報表 (Financial statements)；詞 financial、accounting；intro |
| 2 | R27 OpenStax《Principles of Accounting, Volume 1: Financial Accounting》 | 連結紀錄 | en | 全校共用（不屬於單一課程） | 1 | 概念 財務報表 (Financial statements)；詞 financial、accounting；intro |
| 3 | R23 初級會計(一)｜會計恆等式與借貸法則 | 投影片 1 / 12 「本章目標」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 1 | 概念 財務報表 (Financial statements)；詞 financial、accounting；跨語言；intro |

Source excerpts:
- 「Open textbook on introductory financial accounting (book licence CC BY-NC-SA 4.0).」 — R27 record 0
- 「Financial accounting records a business's transactions and reports them to people outside the business, such as owners, lenders and regulators.」 — R26 page 1

Checks: ✅ R23 in top 3 (rank 3) · ✅ R26 in top 3 (rank 1)

## Q04 · Brief query 4 (EN→ZH)

- Query: `Find Chinese-language resources about thin-film deposition` · persona P-LINH
- Understood: concepts 薄膜沉積; types —; derivation false; language filter zh-Hant; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R09 薄膜工程與實務｜PVD、CVD 與 ALD 比較 | 投影片 1 / 12 「本週目標」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 9 | 概念 薄膜沉積 (Thin-film deposition)；詞 film、thin、deposition；跨語言 |
| 2 | R20 半導體製程與量測技術｜微影與蝕刻 | 投影片 2 / 12 「製程流程」 | zh-Hant | 半導體製程與量測技術｜電機工程學系｜工學院 | 2 | 概念 薄膜沉積 (Thin-film deposition)；詞 film、thin、deposition；跨語言 |
| 3 | R10 濺鍍製程參數筆記 | 第 3 頁 / 3 「常見問題」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 2 | 詞 deposition；跨語言 |

Source excerpts: hidden (1 candidate sentences).

Checks: ✅ R09 in top 3 (rank 1) · ✅ R10 in top 5 (rank 3) · ✅ all results zh-Hant

## Q05 · zh form of Q01

- Query: `MOSFET 臨界電壓 推導` · persona P-LIN
- Understood: concepts 金氧半場效電晶體、臨界電壓; types —; derivation true; language filter —; intro false
- Evidence gate: pass (coverage 1.00)
- Restricted stubs (metadata only): R14

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 14 / 14 「本章重點」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 14 | 概念 金氧半場效電晶體 (MOSFET)、臨界電壓 (Threshold voltage)；詞 推導；derivation |
| 2 | R03 電子學(二)｜MOSFET 臨界電壓推導筆記 | 第 1 頁 / 4 「MOSFET 的工作區」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 4 | 概念 金氧半場效電晶體 (MOSFET)、臨界電壓 (Threshold voltage)；詞 推導；derivation |
| 3 | R04 臨界電壓練習題 | 第 1 頁 / 3 「Problems 1–2」 | en | 電子學(二)｜電機工程學系｜工學院 | 3 | 概念 臨界電壓 (Threshold voltage)、金氧半場效電晶體 (MOSFET)；跨語言；derivation |
| 4 | R13 電子電路學實驗｜MOSFET 特性曲線量測 | 第 4 頁 / 5 「萃取臨界電壓」 | zh-Hant | 電子電路學實驗｜電機工程學系｜工學院 | 5 | 概念 臨界電壓 (Threshold voltage)；詞 mosfet；derivation |
| 5 | R22 MOSFET 臨界電壓一頁摘要 | 第 2 頁 / 2 「The formula in one line」 | en | 半導體元件物理｜半導體學士學位學程｜工學院 | 2 | 概念 臨界電壓 (Threshold voltage)；詞 mosfet；跨語言；derivation |
| 6 | R15 電子學(二)｜期中複習指引 | 第 4 頁 / 4 「自我檢查清單」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 2 | 概念 金氧半場效電晶體 (MOSFET)、臨界電壓 (Threshold voltage) |
| 7 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 2 頁 / 4 「元件與電路」 | mixed | 半導體學士學位學程（不屬於單一課程） | 1 | 概念 臨界電壓 (Threshold voltage) |
| 8 | R16 Sedra & Smith《Microelectronic Circuits》 | 連結紀錄 | en | 全校共用（不屬於單一課程） | 1 | 概念 金氧半場效電晶體 (MOSFET)；跨語言 |

Source excerpts:
- 「MOS 電容依閘極電壓經歷累積、空乏與反轉；MOSFET 的臨界電壓由平帶電壓、$2\phi_F$ 與空乏電荷項組成；基體效應讓臨界電壓隨 $V_{SB}$ 上升。」 — R01 slide 14
- 「飽和區中 $I_D \propto (V_{GS} - V_T)^2$，所以畫 $\sqrt{I_D}$ 對 $V_{GS}$ 的圖，取直線段外插到 $\sqrt{I_D} = 0$，截距就是臨界電壓。」 — R13 page 4
- 「推導 V_T 的順序很固定：先寫閘極電壓怎麼分配，再把強反轉條件 ψs = 2φF 代進去。」 — R03 page 3
- 「An n-channel MOSFET has $V_{T0} = 0.6$ V, $\gamma = 0.5\ \mathrm{V^{1/2}}$ and $2\phi_F = 0.8$ V.」 — R04 page 1

Checks: ✅ R01 in top 3 (rank 1) · ✅ R03 in top 3 (rank 2)

## Q06 · zh doping

- Query: `摻雜 載子濃度` · persona P-LIN
- Understood: concepts 摻雜; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R06 半導體物理｜摻雜與載子濃度 | 投影片 6 / 10 「n 型的載子濃度」 | zh-Hant | 半導體物理｜電機工程學系｜工學院 | 10 | 概念 摻雜 (Doping)；詞 濃度 |
| 2 | R07 固態電子學｜摻雜濃度與費米能階筆記 | 第 1 頁 / 3 「公式整理」 | zh-Hant | 固態電子學｜電機工程學系｜工學院 | 3 | 概念 摻雜 (Doping)；詞 濃度 |
| 3 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 1 頁 / 4 「元件物理」 | mixed | 半導體學士學位學程（不屬於單一課程） | 1 | 概念 摻雜 (Doping)；詞 濃度 |
| 4 | R02 半導體元件物理｜能帶與費米能階 | 投影片 8 / 12 「費米能階的位置」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 3 | 概念 摻雜 (Doping)；詞 濃度 |
| 5 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 5 / 14 「空乏」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 7 | 概念 摻雜 (Doping)；詞 濃度 |
| 6 | R03 電子學(二)｜MOSFET 臨界電壓推導筆記 | 第 3 頁 / 4 「推導的順序」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 1 | 概念 摻雜 (Doping)；詞 濃度 |
| 7 | R22 MOSFET 臨界電壓一頁摘要 | 第 2 頁 / 2 「The formula in one line」 | en | 半導體元件物理｜半導體學士學位學程｜工學院 | 2 | 概念 摻雜 (Doping)；詞 濃度；跨語言 |
| 8 | R17 Neamen《Semiconductor Physics and Devices》 | 連結紀錄 | en | 全校共用（不屬於單一課程） | 1 | 概念 摻雜 (Doping)；詞 濃度；跨語言 |

Source excerpts:
- 「摻雜濃度越高，費米能階離本質能階越遠。」 — R07 page 1
- 「費米能階的位置總結了載子濃度。」 — R02 slide 8
- 「費米能階和本質能階的距離由載子濃度決定：n 型用 $E_F - E_i = kT\ln(n/n_i)$，p 型用 $E_i - E_F = kT\ln(p/n_i)$。」 — R07 page 1

Checks: ✅ R06 in top 3 (rank 1) · ✅ R07 in top 3 (rank 2)

## Q07 · EN→ZH process

- Query: `sputtering parameters` · persona P-LINH
- Understood: concepts 物理氣相沉積; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.33)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 3 頁 / 4 「薄膜與真空」 | mixed | 半導體學士學位學程（不屬於單一課程） | 2 | 概念 物理氣相沉積 (Physical vapor deposition) |
| 2 | R09 薄膜工程與實務｜PVD、CVD 與 ALD 比較 | 投影片 1 / 12 「本週目標」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 7 | 概念 物理氣相沉積 (Physical vapor deposition)；跨語言 |
| 3 | R10 濺鍍製程參數筆記 | 第 1 頁 / 3 「參數與薄膜品質」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 2 | 概念 物理氣相沉積 (Physical vapor deposition)；跨語言 |

Source excerpts: hidden (1 candidate sentences).

Checks: ✅ R10 in top 3 (rank 3) · ✅ R09 in top 3 (rank 2)

## Q08 · previous semesters

- Query: `調整分錄 練習` · persona P-CHEN
- Understood: concepts 調整分錄; types exercises; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R25 初級會計(二)｜調整分錄練習 | 第 1 頁 / 5 「為什麼要做調整分錄」 | zh-Hant | 初級會計(二)｜會計與資訊管理學系｜管理學院 | 5 | 概念 調整分錄 (Adjusting entries)；type |
| 2 | R24 分錄練習筆記 | 第 4 頁 / 4 「給學弟妹的提醒」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 4 | 概念 調整分錄 (Adjusting entries) |
| 3 | R26 財務會計入門學習指南 | 第 5 頁 / 6 「Adjusting entries」 | en | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 1 | 概念 調整分錄 (Adjusting entries)；跨語言 |
| 4 | R28 會計資訊系統｜交易循環與內部控制 | 投影片 9 / 10 「從日記簿到報表」 | zh-Hant | 會計資訊系統｜會計與資訊管理學系｜管理學院 | 1 | 詞 分錄 |
| 5 | R23 初級會計(一)｜會計恆等式與借貸法則 | 投影片 10 / 12 「過帳」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 5 | 詞 分錄 |
| 6 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 6 / 10 「借貸是否平衡」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 5 |  |
| 7 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 7 / 12 「計算範例：8 個灰階、100 個像素」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 1 |  |
| 8 | R15 電子學(二)｜期中複習指引 | 第 4 頁 / 4 「自我檢查清單」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 3 |  |

Source excerpts:
- 「期末調整分錄會再用到這兩個科目。」 — R24 page 3
- 「期末時有些交易已經發生但還沒入帳，或已經入帳但跨越了期間，就要用調整分錄修正。」 — R25 page 1
- 「分錄記熟以後，下學期的調整分錄會輕鬆很多。」 — R24 page 4
- 「At the end of each period, adjusting entries move prepaid expenses into expense, record accrued wages and interest, recognize depreciation and convert unearned revenue into revenue once it is earned.」 — R26 page 5

Checks: ✅ R25 in top 3 (rank 1) · ✅ R24 in top 5 (rank 2) · ✅ R26 in top 5 (rank 3)

## Q09 · lab material

- Query: `真空腔體 漏氣檢測` · persona P-LIN
- Understood: concepts 真空系統; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R12 半導體設備真空系統實務｜實驗手冊：抽氣與漏氣檢測 | 第 1 頁 / 6 「實驗目的」 | zh-Hant | 半導體設備真空系統實務｜半導體學士學位學程｜工學院 | 6 | 概念 真空系統 (Vacuum systems)；詞 漏氣、檢測 |
| 2 | R09 薄膜工程與實務｜PVD、CVD 與 ALD 比較 | 投影片 11 / 12 「真空與製程環境」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 2 | 概念 真空系統 (Vacuum systems)；詞 漏氣、檢測 |
| 3 | R10 濺鍍製程參數筆記 | 第 2 頁 / 3 「實驗記錄方式」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 3 | 概念 真空系統 (Vacuum systems)；詞 漏氣、檢測 |
| 4 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 3 頁 / 4 「薄膜與真空」 | mixed | 半導體學士學位學程（不屬於單一課程） | 1 | 概念 真空系統 (Vacuum systems)；詞 漏氣、檢測 |
| 5 | R13 電子電路學實驗｜MOSFET 特性曲線量測 | 第 4 頁 / 5 「萃取臨界電壓」 | zh-Hant | 電子電路學實驗｜電機工程學系｜工學院 | 1 |  |

Source excerpts:
- 「認識真空腔體、機械幫浦與渦輪分子幫浦，量測抽氣曲線，並用壓力上升法做漏氣檢測。」 — R12 page 1
- 「三種方法都需要穩定的真空系統：腔體壓力、氣體流量與基板溫度都會影響薄膜品質。」 — R09 slide 11
- 「真空系統的操作在設備實務課程中練習。」 — R09 slide 11

Checks: ✅ R12 in top 3 (rank 1)

## Q10 · EN→ZH, type intent

- Query: `Fourier transform exercises` · persona P-LINH
- Understood: concepts 傅立葉分析; types exercises; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R19 傅立葉轉換習題 | 第 2 頁 / 4 「傅立葉轉換習題」 | zh-Hant | 工程數學｜半導體學士學位學程｜工學院 | 3 | 概念 傅立葉分析 (Fourier analysis)；詞 fourier、transform；跨語言；type |
| 2 | R18 工程數學｜傅立葉級數與傅立葉轉換 | 投影片 2 / 12 「傅立葉級數」 | zh-Hant | 工程數學｜半導體學士學位學程｜工學院 | 7 | 概念 傅立葉分析 (Fourier analysis)；詞 fourier、transform；跨語言 |
| 3 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 11 / 12 「另一條路：頻域濾波」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 1 | 概念 傅立葉分析 (Fourier analysis)；詞 fourier、transform；跨語言 |
| 4 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 3 頁 / 4 「頻域濾波」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 1 | 概念 傅立葉分析 (Fourier analysis)；詞 fourier、transform；跨語言 |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ R19 in top 3 (rank 1) · ✅ R18 in top 3 (rank 2)

## Q11 · EN→ZH, design college

- Query: `histogram equalization` · persona P-LINH
- Understood: concepts 直方圖等化; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 1 / 12 「本週目標」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 7 | 概念 直方圖等化 (Histogram equalization)；詞 equalization、histogram；跨語言 |
| 2 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 1 頁 / 4 「直方圖等化」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 2 | 概念 直方圖等化 (Histogram equalization)；詞 histogram、equalization；跨語言 |
| 3 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 5 / 10 「直方圖」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 1 | 詞 histogram；跨語言 |

Source excerpts: hidden (1 candidate sentences).

Checks: ✅ R31 in top 3 (rank 2)

## Q12 · design college

- Query: `色彩模型 RGB CMYK` · persona P-LIN
- Understood: concepts 色彩模型; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R30 色彩學｜色彩模型 RGB、CMYK 與 HSV | 投影片 9 / 10 「設計實務」 | zh-Hant | 色彩學｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 10 | 概念 色彩模型 (Color models) |
| 2 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 9 / 12 「彩色照片怎麼辦？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 3 | 概念 色彩模型 (Color models) |
| 3 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 4 頁 / 4 「什麼時候用哪一種？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 1 | 概念 色彩模型 (Color models) |
| 4 | R32 生成式AI原理與應用｜擴散模型與 Transformer 入門 | 投影片 3 / 10 「擴散模型的想法」 | zh-Hant | 生成式AI原理與應用｜AI創新設計學士學位學程｜設計暨藝術學院 | 10 | 詞 模型 |
| 5 | R15 電子學(二)｜期中複習指引 | 第 1 頁 / 4 「複習範圍」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 2 | 詞 模型 |
| 6 | R20 半導體製程與量測技術｜微影與蝕刻 | 投影片 1 / 12 「本週目標」 | zh-Hant | 半導體製程與量測技術｜電機工程學系｜工學院 | 2 |  |
| 7 | R18 工程數學｜傅立葉級數與傅立葉轉換 | 投影片 6 / 12 「複數形式」 | zh-Hant | 工程數學｜半導體學士學位學程｜工學院 | 1 |  |

Source excerpts:
- 「網頁與 App 使用 RGB（以 HEX 色碼表示）；印刷品使用 CMYK；配色時可以在 HSV 中固定色相、調整彩度與明度，做出協調的色階。」 — R30 slide 9
- 「RGB 是發光的加色、CMYK 是油墨的減色，兩者色域不同；HSV 方便描述與調整顏色，只改明度不會改變色相。」 — R30 slide 10
- 「色彩模型的觀念可以參考「色彩學」課程。」 — R37 slide 9
- 「彩色照片：轉成 HSV，只對 V 做等化，不要對 RGB 三個通道分別做，顏色會跑掉。」 — R31 page 4

Checks: ✅ R30 in top 3 (rank 1)

## Q13 · EN→EN design

- Query: `usability heuristics for AI interfaces` · persona P-LINH
- Understood: concepts 可用性原則; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.44)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R33 AI 介面可用性檢查清單 | 第 3 頁 / 3 「Using the checklist」 | en | AI UI/UX設計｜AI創新設計學士學位學程｜設計暨藝術學院 | 3 | 概念 可用性原則 (Usability heuristics)；詞 heuristic、ai |
| 2 | R32 生成式AI原理與應用｜擴散模型與 Transformer 入門 | 投影片 1 / 10 「本週目標」 | zh-Hant | 生成式AI原理與應用｜AI創新設計學士學位學程｜設計暨藝術學院 | 10 | 詞 ai；跨語言 |

Source excerpts:
- 「Walk through each screen with the checklist during a heuristic evaluation, note problems with their severity, and test the most serious ones with real users in the next design-thinking cycle.」 — R33 page 3
- 「A usable AI interface tells people what the system is doing, how sure it is, and how to fix its mistakes.」 — R33 page 1

Checks: ✅ R33 in top 3 (rank 1)

## Q14 · cross-disciplinary

- Query: `python for accounting data` · persona P-CHEN
- Understood: concepts Python 資料處理; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.33)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 1 / 10 「本週目標」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 10 | 概念 Python 資料處理 (Data processing with Python)；詞 data；跨語言 |
| 2 | R27 OpenStax《Principles of Accounting, Volume 1: Financial Accounting》 | 連結紀錄 | en | 全校共用（不屬於單一課程） | 1 | 詞 accounting |
| 3 | R26 財務會計入門學習指南 | 第 1 頁 / 6 「What financial accounting does」 | en | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 2 | 詞 accounting |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ R29 in top 3 (rank 1)

## Q15 · EN→ZH process

- Query: `lithography and etching` · persona P-LINH
- Understood: concepts 微影、蝕刻; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.47)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 4 頁 / 4 「微影、蝕刻與後段」 | mixed | 半導體學士學位學程（不屬於單一課程） | 1 | 概念 微影 (Photolithography)、蝕刻 (Etching) |
| 2 | R20 半導體製程與量測技術｜微影與蝕刻 | 投影片 12 / 12 「本週重點」 | zh-Hant | 半導體製程與量測技術｜電機工程學系｜工學院 | 10 | 概念 蝕刻 (Etching)、微影 (Photolithography)；跨語言 |

Source excerpts: hidden (1 candidate sentences).

Checks: ✅ R20 in top 3 (rank 2)

## Q16 · EN→ZH

- Query: `energy band and Fermi level explained` · persona P-LINH
- Understood: concepts 能帶、費米能階; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 1 頁 / 4 「元件物理」 | mixed | 半導體學士學位學程（不屬於單一課程） | 2 | 概念 能帶 (Energy band)、費米能階 (Fermi level)；詞 energy、fermi、band、level |
| 2 | R17 Neamen《Semiconductor Physics and Devices》 | 連結紀錄 | en | 全校共用（不屬於單一課程） | 1 | 概念 能帶 (Energy band)；詞 energy、band |
| 3 | R02 半導體元件物理｜能帶與費米能階 | 投影片 9 / 12 「能帶圖怎麼看」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 12 | 概念 能帶 (Energy band)；詞 band、energy；跨語言 |
| 4 | R22 MOSFET 臨界電壓一頁摘要 | 第 1 頁 / 2 「What sets the threshold voltage」 | en | 半導體元件物理｜半導體學士學位學程｜工學院 | 2 | 概念 費米能階 (Fermi level)；詞 fermi、level、band |
| 5 | R07 固態電子學｜摻雜濃度與費米能階筆記 | 第 1 頁 / 3 「公式整理」 | zh-Hant | 固態電子學｜電機工程學系｜工學院 | 3 | 概念 費米能階 (Fermi level)；詞 fermi、level；跨語言 |
| 6 | R04 臨界電壓練習題 | 第 3 頁 / 3 「Problem 5」 | en | 電子學(二)｜電機工程學系｜工學院 | 3 | 概念 費米能階 (Fermi level)；詞 fermi、level |
| 7 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 7 / 14 「強反轉時的能帶圖」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 7 | 概念 能帶 (Energy band)、費米能階 (Fermi level)；詞 band、energy、fermi、level；跨語言 |
| 8 | R06 半導體物理｜摻雜與載子濃度 | 投影片 9 / 10 「摻雜與費米能階」 | zh-Hant | 半導體物理｜電機工程學系｜工學院 | 2 | 概念 費米能階 (Fermi level)、能帶 (Energy band)；詞 energy、band、fermi、level；跨語言 |

Source excerpts:
- 「Commercial textbook on semiconductor physics: energy bands, carrier statistics, doping and pn junctions.」 — R17 record 0
- 「熱平衡時整個系統的費米能階是一條水平線，這是畫 pn 接面與 MOS 能帶圖的出發點。」 — R02 slide 11
- 「The threshold voltage is the gate voltage at which the surface of the p-type substrate reaches strong inversion, when the surface potential equals twice the Fermi potential.」 — R22 page 1

Checks: ✅ R02 in top 3 (rank 3)

## Q17 · symbols

- Query: `V_T body effect` · persona P-LIN
- Understood: concepts 基體效應、臨界電壓; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R22 MOSFET 臨界電壓一頁摘要 | 第 2 頁 / 2 「The formula in one line」 | en | 半導體元件物理｜半導體學士學位學程｜工學院 | 2 | 概念 基體效應 (Body effect)、臨界電壓 (Threshold voltage)；詞 body、effect、v_t |
| 2 | R04 臨界電壓練習題 | 第 1 頁 / 3 「Problems 1–2」 | en | 電子學(二)｜電機工程學系｜工學院 | 3 | 概念 臨界電壓 (Threshold voltage)、基體效應 (Body effect)；詞 body、effect、v_t |
| 3 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 11 / 14 「基體效應」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 6 | 概念 臨界電壓 (Threshold voltage)、基體效應 (Body effect)；詞 body、effect、v_t；跨語言 |
| 4 | R03 電子學(二)｜MOSFET 臨界電壓推導筆記 | 第 2 頁 / 4 「為什麼要會推導」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 4 | 概念 基體效應 (Body effect)、臨界電壓 (Threshold voltage)；詞 body、effect、v_t；跨語言 |
| 5 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 2 頁 / 4 「元件與電路」 | mixed | 半導體學士學位學程（不屬於單一課程） | 1 | 概念 臨界電壓 (Threshold voltage)、基體效應 (Body effect)；詞 body、effect |
| 6 | R13 電子電路學實驗｜MOSFET 特性曲線量測 | 第 4 頁 / 5 「萃取臨界電壓」 | zh-Hant | 電子電路學實驗｜電機工程學系｜工學院 | 3 | 概念 臨界電壓 (Threshold voltage)；詞 v_t；跨語言 |
| 7 | R15 電子學(二)｜期中複習指引 | 第 4 頁 / 4 「自我檢查清單」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 2 | 概念 臨界電壓 (Threshold voltage)、基體效應 (Body effect)；詞 effect、body；跨語言 |

Source excerpts:
- 「With a source-to-body bias, add the body-effect term $\gamma(\sqrt{2\phi_F + V_{SB}} - \sqrt{2\phi_F})$.」 — R22 page 2
- 「Explain in one sentence why the threshold voltage rises with source-to-body bias.」 — R04 page 1
- 「電路題通常直接給 $V_T$，但遇到基體效應或製程題時就要知道 $V_T$ 從哪裡來。」 — R03 page 2
- 「源極與基體之間有反向偏壓 $V_{SB}$ 時，空乏電荷增加，臨界電壓上升：$V_T = V_{T0} + \gamma\left(\sqrt{2\phi_F + V_{SB}} - \sqrt{2\phi_F}\right)$，$\gamma = \frac{\sqrt{2q\varepsilon_s N_A}}{C_{ox}}$。」 — R01 slide 11

Checks: ❌ R03 in top 3 (rank 4) · ✅ R04 in top 3 (rank 2)

## Q18 · filter correctness

- Query: `doping slides` · persona P-LIN · filters {"semester":"113-2","type":"slides"}
- Understood: concepts 摻雜; types slides; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R06 半導體物理｜摻雜與載子濃度 | 投影片 7 / 10 「p 型的載子濃度」 | zh-Hant | 半導體物理｜電機工程學系｜工學院 | 10 | 概念 摻雜 (Doping)；跨語言；type |

Source excerpts: hidden (1 candidate sentences).

Checks: ✅ R06 in top 3 (rank 1)

## Q19a · restricted: not enrolled

- Query: `電子學(一) 第9週講義` · persona P-LIN
- Understood: concepts —; types slides; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)
- Restricted stubs (metadata only): R14

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R15 電子學(二)｜期中複習指引 | 第 2 頁 / 4 「必會的觀念」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 4 | 詞 電子 |
| 2 | R07 固態電子學｜摻雜濃度與費米能階筆記 | 第 2 頁 / 3 「例題」 | zh-Hant | 固態電子學｜電機工程學系｜工學院 | 3 | 詞 電子 |
| 3 | R03 電子學(二)｜MOSFET 臨界電壓推導筆記 | 第 3 頁 / 4 「推導的順序」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 4 | 詞 電子 |
| 4 | R02 半導體元件物理｜能帶與費米能階 | 投影片 9 / 12 「能帶圖怎麼看」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 8 | 詞 電子；type |
| 5 | R06 半導體物理｜摻雜與載子濃度 | 投影片 7 / 10 「p 型的載子濃度」 | zh-Hant | 半導體物理｜電機工程學系｜工學院 | 4 | 詞 電子；type |
| 6 | R13 電子電路學實驗｜MOSFET 特性曲線量測 | 第 4 頁 / 5 「萃取臨界電壓」 | zh-Hant | 電子電路學實驗｜電機工程學系｜工學院 | 5 | 詞 電子 |
| 7 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 9 / 14 「臨界電壓推導」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 5 | 詞 電子；type |
| 8 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 7 / 12 「計算範例：8 個灰階、100 個像素」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 1 | type |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ R14 stub shown · ✅ R14 not in top 50 (rank Infinity)

## Q19b · restricted: enrolled

- Query: `電子學(一) 第9週講義` · persona P-WANG
- Understood: concepts —; types slides; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R14 電子學(一)｜第 9 週講義 | 投影片 9 / 10 「課堂練習」 | zh-Hant | 電子學(一)｜電機工程學系｜工學院 | 10 | 詞 電子；type |
| 2 | R15 電子學(二)｜期中複習指引 | 第 2 頁 / 4 「必會的觀念」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 4 | 詞 電子 |
| 3 | R07 固態電子學｜摻雜濃度與費米能階筆記 | 第 2 頁 / 3 「例題」 | zh-Hant | 固態電子學｜電機工程學系｜工學院 | 3 | 詞 電子 |
| 4 | R03 電子學(二)｜MOSFET 臨界電壓推導筆記 | 第 3 頁 / 4 「推導的順序」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 4 | 詞 電子 |
| 5 | R02 半導體元件物理｜能帶與費米能階 | 投影片 9 / 12 「能帶圖怎麼看」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 8 | 詞 電子；type |
| 6 | R06 半導體物理｜摻雜與載子濃度 | 投影片 7 / 10 「p 型的載子濃度」 | zh-Hant | 半導體物理｜電機工程學系｜工學院 | 4 | 詞 電子；type |
| 7 | R13 電子電路學實驗｜MOSFET 特性曲線量測 | 第 4 頁 / 5 「萃取臨界電壓」 | zh-Hant | 電子電路學實驗｜電機工程學系｜工學院 | 5 | 詞 電子 |
| 8 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 9 / 14 「臨界電壓推導」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 5 | 詞 電子；type |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ R14 in top 3 (rank 1)

## Q19c · restricted: guest

- Query: `電子學(一) 第9週講義` · persona P-GUEST
- Understood: concepts —; types slides; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R07 固態電子學｜摻雜濃度與費米能階筆記 | 第 2 頁 / 3 「例題」 | zh-Hant | 固態電子學｜電機工程學系｜工學院 | 3 | 詞 電子 |
| 2 | R03 電子學(二)｜MOSFET 臨界電壓推導筆記 | 第 3 頁 / 4 「推導的順序」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 4 | 詞 電子 |
| 3 | R02 半導體元件物理｜能帶與費米能階 | 投影片 9 / 12 「能帶圖怎麼看」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 8 | 詞 電子；type |
| 4 | R06 半導體物理｜摻雜與載子濃度 | 投影片 7 / 10 「p 型的載子濃度」 | zh-Hant | 半導體物理｜電機工程學系｜工學院 | 4 | 詞 電子；type |
| 5 | R13 電子電路學實驗｜MOSFET 特性曲線量測 | 第 4 頁 / 5 「萃取臨界電壓」 | zh-Hant | 電子電路學實驗｜電機工程學系｜工學院 | 5 | 詞 電子 |
| 6 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 9 / 14 「臨界電壓推導」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 5 | 詞 電子；type |
| 7 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 7 / 12 「計算範例：8 個灰階、100 個像素」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 1 | type |
| 8 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 2 頁 / 4 「元件與電路」 | mixed | 半導體學士學位學程（不屬於單一課程） | 2 |  |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ R14 absent entirely

## Q20 · negative

- Query: `quantum tunneling in MRAM` · persona P-LIN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: **insufficient evidence** (coverage 0.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate shows insufficient evidence

## Q21 · negative

- Query: `organic chemistry reaction mechanisms` · persona P-CHEN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: **insufficient evidence** (coverage 0.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate shows insufficient evidence

## Q22 · contribution (R35) before/after

- Query: `MOSFET 次臨界 基體效應 筆記` · persona P-LIN
- Understood: concepts 金氧半場效電晶體、基體效應、次臨界導通; types note; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)
- Restricted stubs (metadata only): R14

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R03 電子學(二)｜MOSFET 臨界電壓推導筆記 | 第 4 頁 / 4 「基體效應的例子」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 4 | 概念 基體效應 (Body effect)；詞 臨界、mosfet；type |
| 2 | R22 MOSFET 臨界電壓一頁摘要 | 第 2 頁 / 2 「The formula in one line」 | en | 半導體元件物理｜半導體學士學位學程｜工學院 | 2 | 概念 基體效應 (Body effect)；詞 臨界、mosfet；跨語言；type |
| 3 | R15 電子學(二)｜期中複習指引 | 第 4 頁 / 4 「自我檢查清單」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 2 | 概念 金氧半場效電晶體 (MOSFET)、基體效應 (Body effect)；詞 臨界 |
| 4 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 14 / 14 「本章重點」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 14 | 概念 金氧半場效電晶體 (MOSFET)、基體效應 (Body effect)；詞 臨界 |
| 5 | R04 臨界電壓練習題 | 第 1 頁 / 3 「Problems 1–2」 | en | 電子學(二)｜電機工程學系｜工學院 | 3 | 概念 金氧半場效電晶體 (MOSFET)、基體效應 (Body effect)；詞 臨界；跨語言 |
| 6 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 2 頁 / 4 「元件與電路」 | mixed | 半導體學士學位學程（不屬於單一課程） | 1 | 概念 次臨界導通 (Subthreshold conduction)、基體效應 (Body effect) |
| 7 | R13 電子電路學實驗｜MOSFET 特性曲線量測 | 第 1 頁 / 5 「實驗目的」 | zh-Hant | 電子電路學實驗｜電機工程學系｜工學院 | 5 | 概念 金氧半場效電晶體 (MOSFET)；詞 臨界 |
| 8 | R02 半導體元件物理｜能帶與費米能階 | 投影片 10 / 12 「溫度的影響」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 2 |  |

Source excerpts:
- 「MOS 電容依閘極電壓經歷累積、空乏與反轉；MOSFET 的臨界電壓由平帶電壓、$2\phi_F$ 與空乏電荷項組成；基體效應讓臨界電壓隨 $V_{SB}$ 上升。」 — R01 slide 14
- 「理解 MOS 電容在不同閘極電壓下的三種狀態，推導 MOSFET 的臨界電壓（threshold voltage，亦稱閾值電壓），並說明基體效應。」 — R01 slide 1
- 「能說明基體效應如何改變臨界電壓。」 — R15 page 4
- 「With a source-to-body bias, add the body-effect term $\gamma(\sqrt{2\phi_F + V_{SB}} - \sqrt{2\phi_F})$.」 — R22 page 2

## C-IMG1 · candidate: image (plain language)

- Query: `照片太暗，細節看不清楚，要怎麼調整？` · persona P-CHEN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.38)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 2 / 12 「為什麼照片會灰灰暗暗？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 10 | 詞 照片、細節 |
| 2 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 4 頁 / 4 「什麼時候用哪一種？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 2 | 詞 照片 |
| 3 | R30 色彩學｜色彩模型 RGB、CMYK 與 HSV | 投影片 6 / 10 「只調亮度、不改變顏色」 | zh-Hant | 色彩學｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 4 | 詞 照片 |
| 4 | R24 分錄練習筆記 | 第 4 頁 / 4 「給學弟妹的提醒」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 2 | 詞 調整 |
| 5 | R25 初級會計(二)｜調整分錄練習 | 第 1 頁 / 5 「為什麼要做調整分錄」 | zh-Hant | 初級會計(二)｜會計與資訊管理學系｜管理學院 | 5 | 詞 調整 |
| 6 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 7 / 10 「分布的形狀」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 1 | 詞 清楚 |
| 7 | R23 初級會計(一)｜會計恆等式與借貸法則 | 投影片 11 / 12 「試算表」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 1 | 詞 看不 |
| 8 | R18 工程數學｜傅立葉級數與傅立葉轉換 | 投影片 10 / 12 「應用：訊號與影像處理中的濾波」 | zh-Hant | 工程數學｜半導體學士學位學程｜工學院 | 1 | 詞 細節 |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate passes · ✅ ≥ 2 colleges in top 5 (got 2: COL-DA, COL-MGT)

## C-IMG2 · candidate: image (plain language)

- Query: `照片太暗、對比度很低，怎麼讓細節變清楚？` · persona P-CHEN
- Understood: concepts 影像增強; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.49)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 2 / 12 「為什麼照片會灰灰暗暗？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 11 | 概念 影像增強 (Image enhancement)；詞 對比、照片、細節 |
| 2 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 4 頁 / 4 「什麼時候用哪一種？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 4 | 概念 影像增強 (Image enhancement)；詞 對比、照片 |
| 3 | R30 色彩學｜色彩模型 RGB、CMYK 與 HSV | 投影片 6 / 10 「只調亮度、不改變顏色」 | zh-Hant | 色彩學｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 2 | 詞 照片、對比 |
| 4 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 7 / 10 「分布的形狀」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 1 | 詞 清楚 |
| 5 | R20 半導體製程與量測技術｜微影與蝕刻 | 投影片 5 / 12 「對準與疊對」 | zh-Hant | 半導體製程與量測技術｜電機工程學系｜工學院 | 1 |  |
| 6 | R18 工程數學｜傅立葉級數與傅立葉轉換 | 投影片 10 / 12 「應用：訊號與影像處理中的濾波」 | zh-Hant | 工程數學｜半導體學士學位學程｜工學院 | 1 | 詞 細節 |

Source excerpts:
- 「相鄰區域的亮度差太小，人眼就分辨不出細節，這種情況稱為對比度不足。」 — R37 slide 2
- 「整張照片太暗、對比度低：先試直方圖等化。」 — R31 page 4

Checks: ✅ gate passes · ✅ ≥ 2 colleges in top 5 (got 3: COL-DA, COL-MGT, COL-ENG)

## C-IMG3 · candidate: image (colloquial)

- Query: `怎麼讓灰灰暗暗的照片變清楚` · persona P-CHEN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.65)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 2 / 12 「為什麼照片會灰灰暗暗？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 12 | 詞 灰灰暗暗、照片 |
| 2 | R30 色彩學｜色彩模型 RGB、CMYK 與 HSV | 投影片 6 / 10 「只調亮度、不改變顏色」 | zh-Hant | 色彩學｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 6 | 詞 照片 |
| 3 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 4 頁 / 4 「什麼時候用哪一種？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 3 | 詞 照片 |
| 4 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 7 / 10 「分布的形狀」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 1 | 詞 清楚 |
| 5 | R20 半導體製程與量測技術｜微影與蝕刻 | 投影片 5 / 12 「對準與疊對」 | zh-Hant | 半導體製程與量測技術｜電機工程學系｜工學院 | 3 |  |
| 6 | R32 生成式AI原理與應用｜擴散模型與 Transformer 入門 | 投影片 4 / 10 「用文字控制影像」 | zh-Hant | 生成式AI原理與應用｜AI創新設計學士學位學程｜設計暨藝術學院 | 1 |  |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate passes

## C-IMG4 · candidate: image EN→ZH

- Query: `how to fix a dark low-contrast photo` · persona P-LINH
- Understood: concepts 影像增強; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 3 / 12 「灰階影像與像素值」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 8 | 概念 影像增強 (Image enhancement)；詞 contrast、low；跨語言 |
| 2 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 4 頁 / 4 「什麼時候用哪一種？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 3 | 概念 影像增強 (Image enhancement)；詞 contrast、low；跨語言 |
| 3 | R18 工程數學｜傅立葉級數與傅立葉轉換 | 投影片 10 / 12 「應用：訊號與影像處理中的濾波」 | zh-Hant | 工程數學｜半導體學士學位學程｜工學院 | 1 | 詞 low；跨語言 |
| 4 | R33 AI 介面可用性檢查清單 | 第 1 頁 / 3 「Why AI interfaces need extra care」 | en | AI UI/UX設計｜AI創新設計學士學位學程｜設計暨藝術學院 | 1 | 詞 fix |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate passes · ✅ ≥ 2 cross-language results in top 5 (got 3)

## C-IMG5 · candidate: image (term)

- Query: `直方圖等化` · persona P-CHEN
- Understood: concepts 直方圖等化; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 6 / 12 「直方圖等化的公式」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 12 | 概念 直方圖等化 (Histogram equalization) |
| 2 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 4 頁 / 4 「什麼時候用哪一種？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 4 | 概念 直方圖等化 (Histogram equalization) |
| 3 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 5 / 10 「直方圖」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 4 | 詞 直方 |
| 4 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 8 / 10 「用直方圖看金額分布」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 2 | 詞 直方 |
| 5 | R23 初級會計(一)｜會計恆等式與借貸法則 | 投影片 7 / 12 「複式簿記」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 3 |  |
| 6 | R32 生成式AI原理與應用｜擴散模型與 Transformer 入門 | 投影片 9 / 10 「設計上的應用」 | zh-Hant | 生成式AI原理與應用｜AI創新設計學士學位學程｜設計暨藝術學院 | 1 |  |

Source excerpts:
- 「直方圖等化在空間域直接改像素值。」 — R37 slide 11
- 「整張照片太暗、對比度低：先試直方圖等化。」 — R31 page 4
- 「直方圖等化的想法很直覺，就是讓每一段亮度分到差不多數量的像素，對比自然就拉開了。」 — R31 page 1

Checks: ✅ R31 in top 3 (rank 2)

## C-ACC1 · candidate: accounting (plain language)

- Query: `預付的房租到期末要怎麼記帳？` · persona P-CHEN
- Understood: concepts 分錄; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R23 初級會計(一)｜會計恆等式與借貸法則 | 投影片 10 / 12 「過帳」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 6 | 概念 分錄 (Journal entries)；詞 記帳 |
| 2 | R24 分錄練習筆記 | 第 4 頁 / 4 「給學弟妹的提醒」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 3 | 概念 分錄 (Journal entries)；詞 期末、預付、記帳 |
| 3 | R28 會計資訊系統｜交易循環與內部控制 | 投影片 9 / 10 「從日記簿到報表」 | zh-Hant | 會計資訊系統｜會計與資訊管理學系｜管理學院 | 1 | 概念 分錄 (Journal entries)；詞 記帳 |
| 4 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 2 / 10 「讀取資料」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 1 | 概念 分錄 (Journal entries)；詞 記帳 |
| 5 | R25 初級會計(二)｜調整分錄練習 | 第 2 頁 / 5 「題目一：預付租金」 | zh-Hant | 初級會計(二)｜會計與資訊管理學系｜管理學院 | 3 | 詞 房租、預付 |
| 6 | R26 財務會計入門學習指南 | 第 2 頁 / 6 「The accounting equation」 | en | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 1 | 概念 分錄 (Journal entries)；詞 記帳；跨語言 |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate passes · ❌ R25 in top 3 (rank 5)

## C-ACC2 · candidate: accounting

- Query: `期末調整分錄怎麼做` · persona P-CHEN
- Understood: concepts 調整分錄; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R24 分錄練習筆記 | 第 3 頁 / 4 「容易混淆的科目」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 4 | 概念 調整分錄 (Adjusting entries)；詞 期末 |
| 2 | R25 初級會計(二)｜調整分錄練習 | 第 1 頁 / 5 「為什麼要做調整分錄」 | zh-Hant | 初級會計(二)｜會計與資訊管理學系｜管理學院 | 5 | 概念 調整分錄 (Adjusting entries)；詞 期末 |
| 3 | R26 財務會計入門學習指南 | 第 5 頁 / 6 「Adjusting entries」 | en | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 1 | 概念 調整分錄 (Adjusting entries)；詞 期末；跨語言 |
| 4 | R28 會計資訊系統｜交易循環與內部控制 | 投影片 9 / 10 「從日記簿到報表」 | zh-Hant | 會計資訊系統｜會計與資訊管理學系｜管理學院 | 1 | 詞 分錄 |
| 5 | R23 初級會計(一)｜會計恆等式與借貸法則 | 投影片 10 / 12 「過帳」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 5 | 詞 分錄 |
| 6 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 6 / 10 「借貸是否平衡」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 5 |  |
| 7 | R15 電子學(二)｜期中複習指引 | 第 4 頁 / 4 「自我檢查清單」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 2 |  |
| 8 | R10 濺鍍製程參數筆記 | 第 2 頁 / 3 「實驗記錄方式」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 1 |  |

Source excerpts:
- 「期末調整分錄會再用到這兩個科目。」 — R24 page 3
- 「期末時有些交易已經發生但還沒入帳，或已經入帳但跨越了期間，就要用調整分錄修正。」 — R25 page 1
- 「分錄記熟以後，下學期的調整分錄會輕鬆很多。」 — R24 page 4
- 「At the end of each period, adjusting entries move prepaid expenses into expense, record accrued wages and interest, recognize depreciation and convert unearned revenue into revenue once it is earned.」 — R26 page 5

Checks: ✅ R25 in top 3 (rank 2)

## C-ACC3 · candidate: accounting EN

- Query: `how to record prepaid rent at year end` · persona P-LINH
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.56)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R26 財務會計入門學習指南 | 第 5 頁 / 6 「Adjusting entries」 | en | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 2 | 詞 prepaid、end、record、year |

Source excerpts: hidden (1 candidate sentences).

Checks: ✅ gate passes

## C-SEMI1 · candidate: semiconductor (plain language)

- Query: `電晶體什麼時候會導通？` · persona P-LIN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R02 半導體元件物理｜能帶與費米能階 | 投影片 2 / 12 「能帶的形成」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 8 |  |
| 2 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 14 / 14 「本章重點」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 13 | 詞 電晶體 |
| 3 | R15 電子學(二)｜期中複習指引 | 第 4 頁 / 4 「自我檢查清單」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 2 | 詞 電晶體 |
| 4 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 2 頁 / 4 「元件與電路」 | mixed | 半導體學士學位學程（不屬於單一課程） | 1 | 詞 導通 |
| 5 | R06 半導體物理｜摻雜與載子濃度 | 投影片 7 / 10 「p 型的載子濃度」 | zh-Hant | 半導體物理｜電機工程學系｜工學院 | 4 |  |
| 6 | R03 電子學(二)｜MOSFET 臨界電壓推導筆記 | 第 3 頁 / 4 「推導的順序」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 3 |  |
| 7 | R13 電子電路學實驗｜MOSFET 特性曲線量測 | 第 4 頁 / 5 「萃取臨界電壓」 | zh-Hant | 電子電路學實驗｜電機工程學系｜工學院 | 1 |  |
| 8 | R07 固態電子學｜摻雜濃度與費米能階筆記 | 第 2 頁 / 3 「例題」 | zh-Hant | 固態電子學｜電機工程學系｜工學院 | 1 |  |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate passes

## C-DATA1 · candidate: statistics (plain language)

- Query: `怎麼看一組資料的分布？` · persona P-CHEN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 1 / 10 「本章目標」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 10 | 詞 一組、分布 |
| 2 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 8 / 10 「用直方圖看金額分布」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 9 | 詞 分布 |
| 3 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 5 / 12 「從次數到累積分布」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 8 | 詞 分布 |
| 4 | R02 半導體元件物理｜能帶與費米能階 | 投影片 6 / 12 「費米–狄拉克分布」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 3 | 詞 分布 |
| 5 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 2 頁 / 4 「手算練習」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 1 | 詞 分布 |
| 6 | R32 生成式AI原理與應用｜擴散模型與 Transformer 入門 | 投影片 2 / 10 「什麼是生成式 AI」 | zh-Hant | 生成式AI原理與應用｜AI創新設計學士學位學程｜設計暨藝術學院 | 1 | 詞 分布 |

Source excerpts: hidden (1 candidate sentences).

Checks: ✅ gate passes

## C-ML1 · candidate: multilingual thin film

- Query: `What is the difference between PVD and CVD?` · persona P-LINH
- Understood: concepts 化學氣相沉積、物理氣相沉積; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.47)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R09 薄膜工程與實務｜PVD、CVD 與 ALD 比較 | 投影片 1 / 12 「本週目標」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 12 | 概念 化學氣相沉積 (Chemical vapor deposition)、物理氣相沉積 (Physical vapor deposition)；跨語言 |
| 2 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 3 頁 / 4 「薄膜與真空」 | mixed | 半導體學士學位學程（不屬於單一課程） | 2 | 概念 化學氣相沉積 (Chemical vapor deposition)、物理氣相沉積 (Physical vapor deposition) |
| 3 | R10 濺鍍製程參數筆記 | 第 3 頁 / 3 「常見問題」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 2 | 概念 物理氣相沉積 (Physical vapor deposition)；跨語言 |

Source excerpts:
- 「認識三類薄膜沉積（thin-film deposition）方法：物理氣相沉積（PVD）、化學氣相沉積（CVD）與原子層沉積（ALD），並能依需求選擇。」 — R09 slide 1
- 「在高深寬比的溝槽中，ALD 覆蓋最均勻，CVD 次之；PVD 具方向性，側壁與底部較薄。」 — R09 slide 9

Checks: ✅ gate passes · ✅ R09 in top 3 (rank 1) · ✅ ≥ 2 cross-language results in top 5 (got 2)

## C-ML2 · candidate: multilingual image

- Query: `how to improve contrast in dark images` · persona P-LINH
- Understood: concepts 影像增強; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 2 / 12 「為什麼照片會灰灰暗暗？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 9 | 概念 影像增強 (Image enhancement)；詞 contrast、image、improve；跨語言 |
| 2 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 4 頁 / 4 「什麼時候用哪一種？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 3 | 概念 影像增強 (Image enhancement)；詞 contrast、image、improve；跨語言 |
| 3 | R18 工程數學｜傅立葉級數與傅立葉轉換 | 投影片 10 / 12 「應用：訊號與影像處理中的濾波」 | zh-Hant | 工程數學｜半導體學士學位學程｜工學院 | 1 | 跨語言 |

Source excerpts: hidden (1 candidate sentences).

Checks: ✅ gate passes · ✅ ≥ 2 cross-language results in top 5 (got 3)

## C-COLOR1 · homepage candidate: design

- Query: `RGB 和 CMYK 差在哪？` · persona P-CHEN
- Understood: concepts 色彩模型; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R30 色彩學｜色彩模型 RGB、CMYK 與 HSV | 投影片 10 / 10 「本週重點」 | zh-Hant | 色彩學｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 10 | 概念 色彩模型 (Color models) |
| 2 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 9 / 12 「彩色照片怎麼辦？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 2 | 概念 色彩模型 (Color models) |
| 3 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 4 頁 / 4 「什麼時候用哪一種？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 1 | 概念 色彩模型 (Color models) |

Source excerpts:
- 「網頁與 App 使用 RGB（以 HEX 色碼表示）；印刷品使用 CMYK；配色時可以在 HSV 中固定色相、調整彩度與明度，做出協調的色階。」 — R30 slide 9
- 「RGB 是發光的加色、CMYK 是油墨的減色，兩者色域不同；HSV 方便描述與調整顏色，只改明度不會改變色相。」 — R30 slide 10
- 「常見做法是先轉到 HSV（或 YCbCr），只對亮度通道 V（或 Y）做等化，再轉回 RGB。」 — R37 slide 9
- 「彩色照片：轉成 HSV，只對 V 做等化，不要對 RGB 三個通道分別做，顏色會跑掉。」 — R31 page 4

Checks: ✅ R30 in top 3 (rank 1)

## C-GENAI1 · homepage candidate: AI

- Query: `生成式 AI 怎麼產生圖片？` · persona P-CHEN
- Understood: concepts 生成式 AI; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.59)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R32 生成式AI原理與應用｜擴散模型與 Transformer 入門 | 投影片 2 / 10 「什麼是生成式 AI」 | zh-Hant | 生成式AI原理與應用｜AI創新設計學士學位學程｜設計暨藝術學院 | 10 | 概念 生成式 AI (Generative AI)；詞 ai、產生 |
| 2 | R33 AI 介面可用性檢查清單 | 第 2 頁 / 3 「Checklist」 | en | AI UI/UX設計｜AI創新設計學士學位學程｜設計暨藝術學院 | 3 | 詞 ai；跨語言 |
| 3 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 7 / 12 「計算範例：8 個灰階、100 個像素」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 1 |  |
| 4 | R28 會計資訊系統｜交易循環與內部控制 | 投影片 9 / 10 「從日記簿到報表」 | zh-Hant | 會計資訊系統｜會計與資訊管理學系｜管理學院 | 3 | 詞 產生 |
| 5 | R06 半導體物理｜摻雜與載子濃度 | 投影片 4 / 10 「受體與 p 型半導體」 | zh-Hant | 半導體物理｜電機工程學系｜工學院 | 1 | 詞 產生 |
| 6 | R09 薄膜工程與實務｜PVD、CVD 與 ALD 比較 | 投影片 5 / 12 「PVD：濺鍍」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 1 | 詞 產生 |

Source excerpts: hidden (1 candidate sentences).

Checks: ✅ R32 in top 3 (rank 1)

## D-P1 · dev positive

- Query: `MOS capacitor inversion` · persona P-LIN
- Understood: concepts MOS 電容; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.32)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 13 / 14 「C–V 曲線」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 14 | 概念 MOS 電容 (MOS capacitor)；詞 mos、capacitor、inversion；跨語言 |
| 2 | R22 MOSFET 臨界電壓一頁摘要 | 第 1 頁 / 2 「What sets the threshold voltage」 | en | 半導體元件物理｜半導體學士學位學程｜工學院 | 2 | 概念 MOS 電容 (MOS capacitor)；詞 mos、inversion、capacitor |
| 3 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 2 頁 / 4 「元件與電路」 | mixed | 半導體學士學位學程（不屬於單一課程） | 1 | 概念 MOS 電容 (MOS capacitor)；詞 mos、capacitor、inversion |
| 4 | R04 臨界電壓練習題 | 第 2 頁 / 3 「Problems 3–4」 | en | 電子學(二)｜電機工程學系｜工學院 | 1 | 概念 MOS 電容 (MOS capacitor)；詞 mos、capacitor、inversion |
| 5 | R03 電子學(二)｜MOSFET 臨界電壓推導筆記 | 第 3 頁 / 4 「推導的順序」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 1 | 概念 MOS 電容 (MOS capacitor)；詞 mos、capacitor、inversion；跨語言 |
| 6 | R02 半導體元件物理｜能帶與費米能階 | 投影片 11 / 12 「熱平衡」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 1 | 詞 mos；跨語言 |

Source excerpts:
- 「The threshold voltage is the gate voltage at which the surface of the p-type substrate reaches strong inversion, when the surface potential equals twice the Fermi potential.」 — R22 page 1
- 「低頻 C–V 曲線在強反轉後回升到 $C_{ox}$；高頻量測時反轉層電荷跟不上訊號，電容停在最小值附近。」 — R01 slide 13

Checks: ✅ gate passes

## D-P2 · dev positive

- Query: `CVD vs ALD step coverage` · persona P-LINH
- Understood: concepts 化學氣相沉積、原子層沉積; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.38)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R09 薄膜工程與實務｜PVD、CVD 與 ALD 比較 | 投影片 1 / 12 「本週目標」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 12 | 概念 化學氣相沉積 (Chemical vapor deposition)、原子層沉積 (Atomic layer deposition)；跨語言 |
| 2 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 3 頁 / 4 「薄膜與真空」 | mixed | 半導體學士學位學程（不屬於單一課程） | 1 | 概念 化學氣相沉積 (Chemical vapor deposition)、原子層沉積 (Atomic layer deposition)；詞 step、coverage |

Source excerpts:
- 「認識三類薄膜沉積（thin-film deposition）方法：物理氣相沉積（PVD）、化學氣相沉積（CVD）與原子層沉積（ALD），並能依需求選擇。」 — R09 slide 1
- 「ALD 覆蓋最好但速度最慢；PVD 速度快、材料純度高；CVD 介於兩者之間，適合大面積的介電層。」 — R09 slide 10

Checks: ✅ gate passes

## D-P3 · dev positive

- Query: `借貸法則 例題` · persona P-CHEN
- Understood: concepts 借貸法則; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.51)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R23 初級會計(一)｜會計恆等式與借貸法則 | 投影片 6 / 12 「借貸法則」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 12 | 概念 借貸法則 (Debit and credit rules) |
| 2 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 6 / 10 「借貸是否平衡」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 1 | 概念 借貸法則 (Debit and credit rules) |
| 3 | R24 分錄練習筆記 | 第 1 頁 / 4 「我的記分錄步驟」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 2 | 概念 借貸法則 (Debit and credit rules) |
| 4 | R26 財務會計入門學習指南 | 第 2 頁 / 6 「The accounting equation」 | en | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 1 | 概念 借貸法則 (Debit and credit rules)；跨語言 |
| 5 | R07 固態電子學｜摻雜濃度與費米能階筆記 | 第 2 頁 / 3 「例題」 | zh-Hant | 固態電子學｜電機工程學系｜工學院 | 1 | 詞 例題 |
| 6 | R28 會計資訊系統｜交易循環與內部控制 | 投影片 8 / 10 「系統中的控制」 | zh-Hant | 會計資訊系統｜會計與資訊管理學系｜管理學院 | 3 | 詞 借貸 |
| 7 | R25 初級會計(二)｜調整分錄練習 | 第 3 頁 / 5 「題目二：應付薪資與折舊」 | zh-Hant | 初級會計(二)｜會計與資訊管理學系｜管理學院 | 4 |  |

Source excerpts:
- 「資產與費用增加記借方、減少記貸方；負債、權益與收入增加記貸方、減少記借方。」 — R23 slide 6
- 「每一張傳票的借方合計應該等於貸方合計。」 — R29 slide 6
- 「每筆交易至少影響兩個科目，借方總額一定等於貸方總額，這是檢查記帳有沒有錯的第一道關卡。」 — R23 slide 7

Checks: ✅ gate passes

## D-P4 · dev positive

- Query: `diffusion model basics` · persona P-LINH
- Understood: concepts 生成式 AI; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R32 生成式AI原理與應用｜擴散模型與 Transformer 入門 | 投影片 1 / 10 「本週目標」 | zh-Hant | 生成式AI原理與應用｜AI創新設計學士學位學程｜設計暨藝術學院 | 6 | 概念 生成式 AI (Generative AI)；詞 diffusion、model；跨語言 |
| 2 | R16 Sedra & Smith《Microelectronic Circuits》 | 連結紀錄 | en | 全校共用（不屬於單一課程） | 1 | 詞 model |

Source excerpts: hidden (1 candidate sentences).

Checks: ✅ gate passes

## D-N1 · dev negative

- Query: `blockchain consensus` · persona P-LIN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: **insufficient evidence** (coverage 0.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate shows insufficient evidence

## D-N2 · dev negative

- Query: `nursing care plan template` · persona P-CHEN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: **insufficient evidence** (coverage 0.21)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R33 AI 介面可用性檢查清單 | 第 1 頁 / 3 「Why AI interfaces need extra care」 | en | AI UI/UX設計｜AI創新設計學士學位學程｜設計暨藝術學院 | 1 | 詞 care |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate shows insufficient evidence

## D-N3 · dev negative

- Query: `Shakespeare sonnet analysis` · persona P-LINH
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: **insufficient evidence** (coverage 0.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate shows insufficient evidence

## D-N4 · dev negative

- Query: `protein folding` · persona P-LIN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: **insufficient evidence** (coverage 0.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate shows insufficient evidence

## F-HIST1 · follow-up (defined after run 2): concept from the learning path

- Query: `直方圖` · persona P-CHEN
- Understood: concepts 直方圖; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 8 / 10 「用直方圖看金額分布」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 2 | 概念 直方圖 (Histogram) |
| 2 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 5 / 10 「直方圖」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 5 | 概念 直方圖 (Histogram) |
| 3 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 7 / 12 「計算範例：8 個灰階、100 個像素」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 12 | 概念 直方圖 (Histogram) |
| 4 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 1 頁 / 4 「直方圖等化」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 4 | 概念 直方圖 (Histogram) |

Source excerpts:
- 「直方圖（histogram）以長條高度表示各組次數，長條之間不留空隙。」 — R34 slide 5
- 「`df["金額"].plot.hist(bins=20)` 畫出直方圖。」 — R29 slide 8
- 「這週老師用一張晚上拍的街景示範：整張照片太暗，直方圖的長條幾乎都擠在最左邊。」 — R31 page 1
- 「從 0 一路加到 $k$，就是累積分布函數（CDF），也就是統計學裡的累積相對次數。」 — R37 slide 5

Checks: ✅ R34 in top 3 (rank 2) · ✅ ≥ 2 colleges in top 5 (got 2: COL-MGT, COL-DA)

## F-HIST2 · follow-up (defined after run 2): statistics term used in the formula

- Query: `累積相對次數` · persona P-CHEN
- Understood: concepts 直方圖; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 5 / 12 「從次數到累積分布」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 7 | 概念 直方圖 (Histogram)；詞 次數、累積、相對 |
| 2 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 6 / 10 「累積相對次數與累積分布」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 7 | 概念 直方圖 (Histogram)；詞 次數、累積、相對 |
| 3 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 1 頁 / 4 「直方圖等化」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 2 | 概念 直方圖 (Histogram)；詞 次數、累積、相對 |
| 4 | R07 固態電子學｜摻雜濃度與費米能階筆記 | 第 3 頁 / 3 「容易錯的地方」 | zh-Hant | 固態電子學｜電機工程學系｜工學院 | 2 | 詞 相對 |
| 5 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 10 / 10 「本週重點」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 2 | 概念 直方圖 (Histogram)；詞 次數、累積、相對 |
| 6 | R18 工程數學｜傅立葉級數與傅立葉轉換 | 投影片 2 / 12 「傅立葉級數」 | zh-Hant | 工程數學｜半導體學士學位學程｜工學院 | 2 |  |
| 7 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 4 / 14 「累積」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 2 | 詞 累積 |

Source excerpts:
- 「從 0 一路加到 $k$，就是累積分布函數（CDF），也就是統計學裡的累積相對次數。」 — R37 slide 5
- 「把數值資料分成幾組，記錄每一組的次數、相對次數（次數 ÷ 總數）與累積相對次數。」 — R34 slide 4
- 「我上課時才發現，裡面的 $\sum p_r$ 其實就是統計學教過的累積相對次數，只是最後再乘上 $L-1$，把 0 到 1 的比例換回 0 到 255 的灰階。」 — R31 page 1
- 「| 累積相對次數 | 0.20 | 0.50 | 0.75 | 0.85 | 0.93 | 0.97 | 0.99 | 1.00 |」 — R37 slide 7

Checks: ✅ R34 in top 3 (rank 2)

## Q23 · contribution (R38) before/after approval (defined after run 2)

- Query: `Python 直方圖等化 照片太暗` · persona P-CHEN
- Understood: concepts Python 資料處理、直方圖等化; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.65)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 1 / 12 「本週目標」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 12 | 概念 直方圖等化 (Histogram equalization)；詞 照片 |
| 2 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 1 頁 / 4 「直方圖等化」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 4 | 概念 直方圖等化 (Histogram equalization)；詞 照片 |
| 3 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 3 / 10 「資料清理」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 10 | 概念 Python 資料處理 (Data processing with Python) |
| 4 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 5 / 10 「直方圖」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 3 | 詞 直方 |
| 5 | R30 色彩學｜色彩模型 RGB、CMYK 與 HSV | 投影片 6 / 10 「只調亮度、不改變顏色」 | zh-Hant | 色彩學｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 3 | 詞 照片 |
| 6 | R32 生成式AI原理與應用｜擴散模型與 Transformer 入門 | 投影片 7 / 10 「限制」 | zh-Hant | 生成式AI原理與應用｜AI創新設計學士學位學程｜設計暨藝術學院 | 3 |  |
| 7 | R20 半導體製程與量測技術｜微影與蝕刻 | 投影片 5 / 12 「對準與疊對」 | zh-Hant | 半導體製程與量測技術｜電機工程學系｜工學院 | 1 |  |

Source excerpts:
- 「用直方圖等化（histogram equalization）自動拉開亮度分布。」 — R37 slide 1
- 「整張照片太暗、對比度低：先試直方圖等化。」 — R31 page 4
- 「這週老師用一張晚上拍的街景示範：整張照片太暗，直方圖的長條幾乎都擠在最左邊。」 — R31 page 1

## H-1 · homepage chip (defined after run 3)

- Query: `照片太暗、對比度低` · persona P-CHEN
- Understood: concepts 影像增強; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 2 / 12 「為什麼照片會灰灰暗暗？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 10 | 概念 影像增強 (Image enhancement)；詞 對比、照片 |
| 2 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 4 頁 / 4 「什麼時候用哪一種？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 4 | 概念 影像增強 (Image enhancement)；詞 對比、照片 |
| 3 | R30 色彩學｜色彩模型 RGB、CMYK 與 HSV | 投影片 6 / 10 「只調亮度、不改變顏色」 | zh-Hant | 色彩學｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 2 | 詞 照片、對比 |
| 4 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 3 / 10 「資料清理」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 1 |  |
| 5 | R20 半導體製程與量測技術｜微影與蝕刻 | 投影片 4 / 12 「曝光與解析度」 | zh-Hant | 半導體製程與量測技術｜電機工程學系｜工學院 | 1 |  |
| 6 | R18 工程數學｜傅立葉級數與傅立葉轉換 | 投影片 10 / 12 「應用：訊號與影像處理中的濾波」 | zh-Hant | 工程數學｜半導體學士學位學程｜工學院 | 1 |  |

Source excerpts:
- 「整張照片太暗、對比度低：先試直方圖等化。」 — R31 page 4
- 「修圖軟體的亮度滑桿也是類似的概念；影像處理在增強彩色照片的對比時，也常只處理亮度通道。」 — R30 slide 6
- 「影像增強（image enhancement）就是把原本的灰階重新對應到新的灰階，讓細節更容易被看見。」 — R37 slide 3
- 「相鄰區域的亮度差太小，人眼就分辨不出細節，這種情況稱為對比度不足。」 — R37 slide 2

Checks: ✅ gate passes · ✅ R37 in top 3 (rank 1)

## H-2 · homepage chip = Q08

- Query: `調整分錄 練習` · persona P-CHEN
- Understood: concepts 調整分錄; types exercises; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R25 初級會計(二)｜調整分錄練習 | 第 1 頁 / 5 「為什麼要做調整分錄」 | zh-Hant | 初級會計(二)｜會計與資訊管理學系｜管理學院 | 5 | 概念 調整分錄 (Adjusting entries)；type |
| 2 | R24 分錄練習筆記 | 第 4 頁 / 4 「給學弟妹的提醒」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 4 | 概念 調整分錄 (Adjusting entries) |
| 3 | R26 財務會計入門學習指南 | 第 5 頁 / 6 「Adjusting entries」 | en | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 1 | 概念 調整分錄 (Adjusting entries)；跨語言 |
| 4 | R28 會計資訊系統｜交易循環與內部控制 | 投影片 9 / 10 「從日記簿到報表」 | zh-Hant | 會計資訊系統｜會計與資訊管理學系｜管理學院 | 1 | 詞 分錄 |
| 5 | R23 初級會計(一)｜會計恆等式與借貸法則 | 投影片 10 / 12 「過帳」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 5 | 詞 分錄 |
| 6 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 6 / 10 「借貸是否平衡」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 5 |  |
| 7 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 7 / 12 「計算範例：8 個灰階、100 個像素」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 1 |  |
| 8 | R15 電子學(二)｜期中複習指引 | 第 4 頁 / 4 「自我檢查清單」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 3 |  |

Source excerpts:
- 「期末調整分錄會再用到這兩個科目。」 — R24 page 3
- 「期末時有些交易已經發生但還沒入帳，或已經入帳但跨越了期間，就要用調整分錄修正。」 — R25 page 1
- 「分錄記熟以後，下學期的調整分錄會輕鬆很多。」 — R24 page 4
- 「At the end of each period, adjusting entries move prepaid expenses into expense, record accrued wages and interest, recognize depreciation and convert unearned revenue into revenue once it is earned.」 — R26 page 5

Checks: ✅ R25 in top 3 (rank 1)

## H-3 · homepage chip (Q05 without spaces)

- Query: `MOSFET 臨界電壓推導` · persona P-LIN
- Understood: concepts 金氧半場效電晶體、臨界電壓; types —; derivation true; language filter —; intro false
- Evidence gate: pass (coverage 1.00)
- Restricted stubs (metadata only): R14

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 14 / 14 「本章重點」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 14 | 概念 金氧半場效電晶體 (MOSFET)、臨界電壓 (Threshold voltage)；詞 推導；derivation |
| 2 | R03 電子學(二)｜MOSFET 臨界電壓推導筆記 | 第 1 頁 / 4 「MOSFET 的工作區」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 4 | 概念 金氧半場效電晶體 (MOSFET)、臨界電壓 (Threshold voltage)；詞 推導；derivation |
| 3 | R04 臨界電壓練習題 | 第 1 頁 / 3 「Problems 1–2」 | en | 電子學(二)｜電機工程學系｜工學院 | 3 | 概念 臨界電壓 (Threshold voltage)、金氧半場效電晶體 (MOSFET)；跨語言；derivation |
| 4 | R13 電子電路學實驗｜MOSFET 特性曲線量測 | 第 4 頁 / 5 「萃取臨界電壓」 | zh-Hant | 電子電路學實驗｜電機工程學系｜工學院 | 5 | 概念 臨界電壓 (Threshold voltage)；詞 mosfet；derivation |
| 5 | R22 MOSFET 臨界電壓一頁摘要 | 第 2 頁 / 2 「The formula in one line」 | en | 半導體元件物理｜半導體學士學位學程｜工學院 | 2 | 概念 臨界電壓 (Threshold voltage)；詞 mosfet；跨語言；derivation |
| 6 | R15 電子學(二)｜期中複習指引 | 第 4 頁 / 4 「自我檢查清單」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 2 | 概念 金氧半場效電晶體 (MOSFET)、臨界電壓 (Threshold voltage) |
| 7 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 2 頁 / 4 「元件與電路」 | mixed | 半導體學士學位學程（不屬於單一課程） | 2 | 概念 臨界電壓 (Threshold voltage) |
| 8 | R16 Sedra & Smith《Microelectronic Circuits》 | 連結紀錄 | en | 全校共用（不屬於單一課程） | 1 | 概念 金氧半場效電晶體 (MOSFET)；跨語言 |

Source excerpts:
- 「理解 MOS 電容在不同閘極電壓下的三種狀態，推導 MOSFET 的臨界電壓（threshold voltage，亦稱閾值電壓），並說明基體效應。」 — R01 slide 1
- 「飽和區中 $I_D \propto (V_{GS} - V_T)^2$，所以畫 $\sqrt{I_D}$ 對 $V_{GS}$ 的圖，取直線段外插到 $\sqrt{I_D} = 0$，截距就是臨界電壓。」 — R13 page 4
- 「推導 V_T 的順序很固定：先寫閘極電壓怎麼分配，再把強反轉條件 ψs = 2φF 代進去。」 — R03 page 3
- 「An n-channel MOSFET has $V_{T0} = 0.6$ V, $\gamma = 0.5\ \mathrm{V^{1/2}}$ and $2\phi_F = 0.8$ V.」 — R04 page 1

Checks: ✅ R01 in top 3 (rank 1) · ✅ R03 in top 3 (rank 2)

## H-4 · homepage chip, English (defined after run 3)

- Query: `How do diffusion models generate images?` · persona P-CHEN
- Understood: concepts 生成式 AI; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R32 生成式AI原理與應用｜擴散模型與 Transformer 入門 | 投影片 1 / 10 「本週目標」 | zh-Hant | 生成式AI原理與應用｜AI創新設計學士學位學程｜設計暨藝術學院 | 6 | 概念 生成式 AI (Generative AI)；詞 diffusion、model；跨語言 |
| 2 | R16 Sedra & Smith《Microelectronic Circuits》 | 連結紀錄 | en | 全校共用（不屬於單一課程） | 1 | 詞 model |
| 3 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 3 / 12 「灰階影像與像素值」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 2 | 詞 image；跨語言 |

Source excerpts: hidden (1 candidate sentences).

Checks: ✅ R32 in top 3 (rank 1) · ✅ ≥ 1 cross-language results in top 3 (got 2)

## H-EN1 · English UI chip = C-IMG4

- Query: `how to fix a dark low-contrast photo` · persona P-LINH
- Understood: concepts 影像增強; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 3 / 12 「灰階影像與像素值」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 8 | 概念 影像增強 (Image enhancement)；詞 contrast、low；跨語言 |
| 2 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 4 頁 / 4 「什麼時候用哪一種？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 3 | 概念 影像增強 (Image enhancement)；詞 contrast、low；跨語言 |
| 3 | R18 工程數學｜傅立葉級數與傅立葉轉換 | 投影片 10 / 12 「應用：訊號與影像處理中的濾波」 | zh-Hant | 工程數學｜半導體學士學位學程｜工學院 | 1 | 詞 low；跨語言 |
| 4 | R33 AI 介面可用性檢查清單 | 第 1 頁 / 3 「Why AI interfaces need extra care」 | en | AI UI/UX設計｜AI創新設計學士學位學程｜設計暨藝術學院 | 1 | 詞 fix |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ R37 in top 3 (rank 1)

## H-EN2 · English UI chip (defined after run 3)

- Query: `adjusting entries practice` · persona P-LINH
- Understood: concepts 調整分錄; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.31)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R26 財務會計入門學習指南 | 第 5 頁 / 6 「Adjusting entries」 | en | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 2 | 概念 調整分錄 (Adjusting entries)；詞 adjusting、entry |
| 2 | R25 初級會計(二)｜調整分錄練習 | 第 1 頁 / 5 「為什麼要做調整分錄」 | zh-Hant | 初級會計(二)｜會計與資訊管理學系｜管理學院 | 1 | 概念 調整分錄 (Adjusting entries)；詞 adjusting、entry；跨語言 |
| 3 | R24 分錄練習筆記 | 第 4 頁 / 4 「給學弟妹的提醒」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 2 | 概念 調整分錄 (Adjusting entries)；詞 adjusting、entry；跨語言 |

Source excerpts: hidden (1 candidate sentences).

Checks: ✅ R25 in top 3 (rank 2)

## H-EN3 · English UI chip (defined after run 3)

- Query: `MOSFET threshold voltage derivation` · persona P-LINH
- Understood: concepts 臨界電壓、金氧半場效電晶體; types —; derivation true; language filter —; intro false
- Evidence gate: pass (coverage 0.52)
- Restricted stubs (metadata only): R14

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R04 臨界電壓練習題 | 第 1 頁 / 3 「Problems 1–2」 | en | 電子學(二)｜電機工程學系｜工學院 | 3 | 概念 臨界電壓 (Threshold voltage)、金氧半場效電晶體 (MOSFET)；詞 threshold、voltage；derivation |
| 2 | R03 電子學(二)｜MOSFET 臨界電壓推導筆記 | 第 1 頁 / 4 「MOSFET 的工作區」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 4 | 概念 金氧半場效電晶體 (MOSFET)、臨界電壓 (Threshold voltage)；詞 voltage、threshold；跨語言；derivation |
| 3 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 14 / 14 「本章重點」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 6 | 概念 金氧半場效電晶體 (MOSFET)、臨界電壓 (Threshold voltage)；詞 voltage、threshold；跨語言；derivation |
| 4 | R22 MOSFET 臨界電壓一頁摘要 | 第 1 頁 / 2 「What sets the threshold voltage」 | en | 半導體元件物理｜半導體學士學位學程｜工學院 | 2 | 概念 臨界電壓 (Threshold voltage)；詞 voltage、threshold、mosfet；derivation |
| 5 | R13 電子電路學實驗｜MOSFET 特性曲線量測 | 第 4 頁 / 5 「萃取臨界電壓」 | zh-Hant | 電子電路學實驗｜電機工程學系｜工學院 | 5 | 概念 臨界電壓 (Threshold voltage)；詞 mosfet、voltage、threshold；跨語言；derivation |
| 6 | R15 電子學(二)｜期中複習指引 | 第 4 頁 / 4 「自我檢查清單」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 2 | 概念 金氧半場效電晶體 (MOSFET)、臨界電壓 (Threshold voltage)；詞 voltage、threshold；跨語言 |
| 7 | R16 Sedra & Smith《Microelectronic Circuits》 | 連結紀錄 | en | 全校共用（不屬於單一課程） | 1 | 概念 金氧半場效電晶體 (MOSFET) |
| 8 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 2 頁 / 4 「元件與電路」 | mixed | 半導體學士學位學程（不屬於單一課程） | 1 | 概念 臨界電壓 (Threshold voltage)；詞 voltage、threshold |

Source excerpts:
- 「Explain in one sentence why the threshold voltage rises with source-to-body bias.」 — R04 page 1
- 「The threshold voltage is the gate voltage at which the surface of the p-type substrate reaches strong inversion, when the surface potential equals twice the Fermi potential.」 — R22 page 1
- 「MOS 電容依閘極電壓經歷累積、空乏與反轉；MOSFET 的臨界電壓由平帶電壓、$2\phi_F$ 與空乏電荷項組成；基體效應讓臨界電壓隨 $V_{SB}$ 上升。」 — R01 slide 14

Checks: ✅ R01 in top 3 (rank 3)

## H-EN4 · English UI chip, Chinese = C-GENAI1

- Query: `生成式 AI 怎麼產生圖片？` · persona P-LINH
- Understood: concepts 生成式 AI; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.59)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R32 生成式AI原理與應用｜擴散模型與 Transformer 入門 | 投影片 2 / 10 「什麼是生成式 AI」 | zh-Hant | 生成式AI原理與應用｜AI創新設計學士學位學程｜設計暨藝術學院 | 10 | 概念 生成式 AI (Generative AI)；詞 ai、產生 |
| 2 | R33 AI 介面可用性檢查清單 | 第 2 頁 / 3 「Checklist」 | en | AI UI/UX設計｜AI創新設計學士學位學程｜設計暨藝術學院 | 3 | 詞 ai；跨語言 |
| 3 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 7 / 12 「計算範例：8 個灰階、100 個像素」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 1 |  |
| 4 | R28 會計資訊系統｜交易循環與內部控制 | 投影片 9 / 10 「從日記簿到報表」 | zh-Hant | 會計資訊系統｜會計與資訊管理學系｜管理學院 | 3 | 詞 產生 |
| 5 | R06 半導體物理｜摻雜與載子濃度 | 投影片 4 / 10 「受體與 p 型半導體」 | zh-Hant | 半導體物理｜電機工程學系｜工學院 | 1 | 詞 產生 |
| 6 | R09 薄膜工程與實務｜PVD、CVD 與 ALD 比較 | 投影片 5 / 12 「PVD：濺鍍」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 1 | 詞 產生 |

Source excerpts: hidden (1 candidate sentences).

Checks: ✅ R32 in top 3 (rank 1)

## Q24 · main demo query (= C-IMG2)

- Query: `照片太暗、對比度很低，怎麼讓細節變清楚？` · persona P-CHEN
- Understood: concepts 影像增強; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.49)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 2 / 12 「為什麼照片會灰灰暗暗？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 11 | 概念 影像增強 (Image enhancement)；詞 對比、照片、細節 |
| 2 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 4 頁 / 4 「什麼時候用哪一種？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 4 | 概念 影像增強 (Image enhancement)；詞 對比、照片 |
| 3 | R30 色彩學｜色彩模型 RGB、CMYK 與 HSV | 投影片 6 / 10 「只調亮度、不改變顏色」 | zh-Hant | 色彩學｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 2 | 詞 照片、對比 |
| 4 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 7 / 10 「分布的形狀」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 1 | 詞 清楚 |
| 5 | R20 半導體製程與量測技術｜微影與蝕刻 | 投影片 5 / 12 「對準與疊對」 | zh-Hant | 半導體製程與量測技術｜電機工程學系｜工學院 | 1 |  |
| 6 | R18 工程數學｜傅立葉級數與傅立葉轉換 | 投影片 10 / 12 「應用：訊號與影像處理中的濾波」 | zh-Hant | 工程數學｜半導體學士學位學程｜工學院 | 1 | 詞 細節 |

Source excerpts:
- 「相鄰區域的亮度差太小，人眼就分辨不出細節，這種情況稱為對比度不足。」 — R37 slide 2
- 「整張照片太暗、對比度低：先試直方圖等化。」 — R31 page 4

Checks: ✅ gate passes · ✅ R37 in top 3 (rank 1) · ✅ R31 in top 3 (rank 2) · ✅ source excerpts shown

## Q25 · multilingual demo (= C-ML1)

- Query: `What is the difference between PVD and CVD?` · persona P-LINH
- Understood: concepts 化學氣相沉積、物理氣相沉積; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.47)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R09 薄膜工程與實務｜PVD、CVD 與 ALD 比較 | 投影片 1 / 12 「本週目標」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 12 | 概念 化學氣相沉積 (Chemical vapor deposition)、物理氣相沉積 (Physical vapor deposition)；跨語言 |
| 2 | R21 半導體術語中英對照表 Semiconductor Glossary | 第 3 頁 / 4 「薄膜與真空」 | mixed | 半導體學士學位學程（不屬於單一課程） | 2 | 概念 化學氣相沉積 (Chemical vapor deposition)、物理氣相沉積 (Physical vapor deposition) |
| 3 | R10 濺鍍製程參數筆記 | 第 3 頁 / 3 「常見問題」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 2 | 概念 物理氣相沉積 (Physical vapor deposition)；跨語言 |

Source excerpts:
- 「認識三類薄膜沉積（thin-film deposition）方法：物理氣相沉積（PVD）、化學氣相沉積（CVD）與原子層沉積（ALD），並能依需求選擇。」 — R09 slide 1
- 「在高深寬比的溝槽中，ALD 覆蓋最均勻，CVD 次之；PVD 具方向性，側壁與底部較薄。」 — R09 slide 9

Checks: ✅ R09 in top 3 (rank 1) · ✅ ≥ 2 cross-language results in top 3 (got 2)

## Q26 · atlas follow-up (= F-HIST1)

- Query: `直方圖` · persona P-CHEN
- Understood: concepts 直方圖; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 1.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 8 / 10 「用直方圖看金額分布」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 2 | 概念 直方圖 (Histogram) |
| 2 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 5 / 10 「直方圖」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 5 | 概念 直方圖 (Histogram) |
| 3 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 7 / 12 「計算範例：8 個灰階、100 個像素」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 12 | 概念 直方圖 (Histogram) |
| 4 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 1 頁 / 4 「直方圖等化」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 4 | 概念 直方圖 (Histogram) |

Source excerpts:
- 「直方圖（histogram）以長條高度表示各組次數，長條之間不留空隙。」 — R34 slide 5
- 「`df["金額"].plot.hist(bins=20)` 畫出直方圖。」 — R29 slide 8
- 「這週老師用一張晚上拍的街景示範：整張照片太暗，直方圖的長條幾乎都擠在最左邊。」 — R31 page 1
- 「從 0 一路加到 $k$，就是累積分布函數（CDF），也就是統計學裡的累積相對次數。」 — R37 slide 5

Checks: ✅ R34 in top 3 (rank 2) · ✅ ≥ 2 colleges in top 5 (got 2: COL-MGT, COL-DA)

## E-ACC1 · final check: everyday accounting (paying a bill)

- Query: `公司付了這個月的水電費，帳要怎麼記？` · persona P-CHEN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.45)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R24 分錄練習筆記 | 第 2 頁 / 4 「練習題」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 1 | 詞 水電費 |
| 2 | R25 初級會計(二)｜調整分錄練習 | 第 4 頁 / 5 「題目三：預收收入」 | zh-Hant | 初級會計(二)｜會計與資訊管理學系｜管理學院 | 4 |  |
| 3 | R23 初級會計(一)｜會計恆等式與借貸法則 | 投影片 9 / 12 「分錄範例二」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 2 |  |
| 4 | R28 會計資訊系統｜交易循環與內部控制 | 投影片 4 / 10 「支出循環」 | zh-Hant | 會計資訊系統｜會計與資訊管理學系｜管理學院 | 2 |  |
| 5 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 3 / 10 「資料清理」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 5 |  |
| 6 | R26 財務會計入門學習指南 | 第 3 頁 / 6 「The main financial statements」 | en | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 1 | 跨語言 |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate passes · ✅ R24 in top 3 (rank 1) · ✅ R24 best passage in 2 (got 2) · ✅ R23 in top 5 (rank 3) · ❌ source excerpts shown

## E-ACC2 · final check: everyday accounting (buying equipment)

- Query: `用現金買了一台設備，帳要記在哪一邊？` · persona P-CHEN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.36)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R23 初級會計(一)｜會計恆等式與借貸法則 | 投影片 8 / 12 「分錄範例一」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 10 | 詞 現金、設備 |
| 2 | R24 分錄練習筆記 | 第 2 頁 / 4 「練習題」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 2 | 詞 現金 |
| 3 | R28 會計資訊系統｜交易循環與內部控制 | 投影片 3 / 10 「收入循環」 | zh-Hant | 會計資訊系統｜會計與資訊管理學系｜管理學院 | 4 |  |
| 4 | R25 初級會計(二)｜調整分錄練習 | 第 3 頁 / 5 「題目二：應付薪資與折舊」 | zh-Hant | 初級會計(二)｜會計與資訊管理學系｜管理學院 | 2 | 詞 設備 |
| 5 | R12 半導體設備真空系統實務｜實驗手冊：抽氣與漏氣檢測 | 第 2 頁 / 6 「設備與安全」 | zh-Hant | 半導體設備真空系統實務｜半導體學士學位學程｜工學院 | 6 | 詞 設備 |
| 6 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 3 / 10 「資料清理」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 4 |  |
| 7 | R09 薄膜工程與實務｜PVD、CVD 與 ALD 比較 | 投影片 11 / 12 「真空與製程環境」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 1 | 詞 設備 |

Source excerpts:
- 「以現金購買設備 30,000 元：借 設備 30,000；貸 現金 30,000。」 — R23 slide 8
- 「資產類如現金、應收帳款、設備；負債類如應付帳款、借款；權益類如業主資本；另有收入與費用科目。」 — R23 slide 4

Checks: ✅ gate passes · ✅ R23 in top 3 (rank 1) · ✅ R23 best passage in 6/8 (got 8)

## E-ACC3 · final check: everyday accounting (paying a supplier)

- Query: `跟廠商買東西，付款前要先核對哪些單據？` · persona P-CHEN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.34)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R28 會計資訊系統｜交易循環與內部控制 | 投影片 4 / 10 「支出循環」 | zh-Hant | 會計資訊系統｜會計與資訊管理學系｜管理學院 | 2 | 詞 付款、核對 |
| 2 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 4 / 10 「依科目彙總」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 1 | 詞 核對 |
| 3 | R23 初級會計(一)｜會計恆等式與借貸法則 | 投影片 7 / 12 「複式簿記」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 1 |  |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate passes · ✅ R28 in top 1 (rank 1) · ✅ R28 best passage in 4 (got 4)

## E-ACC4 · final check: everyday accounting, English question

- Query: `How do I record paying the electricity bill?` · persona P-LINH
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: **insufficient evidence** (coverage 0.20)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R26 財務會計入門學習指南 | 第 1 頁 / 6 「What financial accounting does」 | en | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 2 | 詞 record |

Source excerpts: hidden (0 candidate sentences).

Checks: ❌ R24 in top 5 (rank Infinity)

## E-STAT1 · reserve demo: statistics in plain words

- Query: `薪水的平均數比中位數高很多，代表什麼？` · persona P-CHEN
- Understood: concepts 敘述統計; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.33)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 2 / 10 「平均數、中位數與眾數」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 9 | 概念 敘述統計 (Descriptive statistics)；詞 平均、中位數 |
| 2 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 7 / 10 「敘述統計」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 3 | 概念 敘述統計 (Descriptive statistics)；詞 平均 |
| 3 | R23 初級會計(一)｜會計恆等式與借貸法則 | 投影片 5 / 12 「借方與貸方」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 2 | 詞 代表 |
| 4 | R18 工程數學｜傅立葉級數與傅立葉轉換 | 投影片 3 / 12 「係數的求法」 | zh-Hant | 工程數學｜半導體學士學位學程｜工學院 | 1 | 詞 平均 |
| 5 | R10 濺鍍製程參數筆記 | 第 1 頁 / 3 「參數與薄膜品質」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 1 | 詞 平均 |
| 6 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 5 / 12 「從次數到累積分布」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 3 |  |
| 7 | R31 數位影像處理｜直方圖等化與頻域濾波筆記 | 第 4 頁 / 4 「什麼時候用哪一種？」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 3 | 詞 很多、平均 |
| 8 | R24 分錄練習筆記 | 第 4 頁 / 4 「給學弟妹的提醒」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 1 | 詞 很多 |

Source excerpts:
- 「平均數受極端值影響大；中位數是排序後位於中間的值，比較穩定；眾數是出現次數最多的值，類別資料也能用。」 — R34 slide 2
- 「右偏分布（例如所得）的平均數通常大於中位數，報告時要說清楚用的是哪一個。」 — R34 slide 7
- 「`df["金額"].describe()` 一次給出筆數、平均數、標準差與四分位數，快速掌握資料的樣子。」 — R29 slide 7

Checks: ✅ gate passes · ✅ R34 in top 1 (rank 1) · ✅ R34 best passage in 2/7 (got 2)

## E-DATA1 · supporting demo: accounting question, answer in the Python course

- Query: `怎麼找出帳上金額異常的交易？` · persona P-CHEN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.76)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 9 / 10 「找出異常交易」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 9 | 詞 異常、找出、交易 |
| 2 | R24 分錄練習筆記 | 第 1 頁 / 4 「我的記分錄步驟」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 1 | 詞 金額、交易 |
| 3 | R28 會計資訊系統｜交易循環與內部控制 | 投影片 3 / 10 「收入循環」 | zh-Hant | 會計資訊系統｜會計與資訊管理學系｜管理學院 | 10 | 詞 交易 |
| 4 | R23 初級會計(一)｜會計恆等式與借貸法則 | 投影片 7 / 12 「複式簿記」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 5 | 詞 交易 |
| 5 | R25 初級會計(二)｜調整分錄練習 | 第 1 頁 / 5 「為什麼要做調整分錄」 | zh-Hant | 初級會計(二)｜會計與資訊管理學系｜管理學院 | 1 | 詞 交易 |
| 6 | R12 半導體設備真空系統實務｜實驗手冊：抽氣與漏氣檢測 | 第 5 頁 / 6 「氦氣測漏」 | zh-Hant | 半導體設備真空系統實務｜半導體學士學位學程｜工學院 | 1 | 詞 找出 |

Source excerpts: hidden (1 candidate sentences).

Checks: ✅ gate passes · ✅ R29 in top 1 (rank 1) · ✅ R29 best passage in 8/9 (got 9)

## E-UX1 · final check: design, Chinese question to English checklist

- Query: `怎麼判斷一個 AI 介面好不好用？` · persona P-CHEN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.42)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R33 AI 介面可用性檢查清單 | 第 1 頁 / 3 「Why AI interfaces need extra care」 | en | AI UI/UX設計｜AI創新設計學士學位學程｜設計暨藝術學院 | 3 | 詞 介面、ai；跨語言 |
| 2 | R32 生成式AI原理與應用｜擴散模型與 Transformer 入門 | 投影片 9 / 10 「設計上的應用」 | zh-Hant | 生成式AI原理與應用｜AI創新設計學士學位學程｜設計暨藝術學院 | 10 | 詞 判斷、ai |
| 3 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 9 / 10 「找出異常交易」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 3 | 詞 判斷 |
| 4 | R15 電子學(二)｜期中複習指引 | 第 2 頁 / 4 「必會的觀念」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 1 | 詞 判斷 |
| 5 | R20 半導體製程與量測技術｜微影與蝕刻 | 投影片 8 / 12 「選擇比與終點偵測」 | zh-Hant | 半導體製程與量測技術｜電機工程學系｜工學院 | 1 | 詞 判斷 |
| 6 | R19 傅立葉轉換習題 | 第 1 頁 / 4 「傅立葉級數習題」 | zh-Hant | 工程數學｜半導體學士學位學程｜工學院 | 1 | 詞 判斷 |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate passes · ✅ R33 in top 1 (rank 1)

## E-ACC5 · final check: everyday accounting with the everyday word 記帳 (rephrasing of E-ACC1)

- Query: `付水電費要怎麼記帳？` · persona P-CHEN
- Understood: concepts 分錄; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R23 初級會計(一)｜會計恆等式與借貸法則 | 投影片 10 / 12 「過帳」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 6 | 概念 分錄 (Journal entries)；詞 記帳 |
| 2 | R24 分錄練習筆記 | 第 1 頁 / 4 「我的記分錄步驟」 | zh-Hant | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 4 | 概念 分錄 (Journal entries)；詞 記帳 |
| 3 | R28 會計資訊系統｜交易循環與內部控制 | 投影片 9 / 10 「從日記簿到報表」 | zh-Hant | 會計資訊系統｜會計與資訊管理學系｜管理學院 | 1 | 概念 分錄 (Journal entries)；詞 記帳 |
| 4 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 2 / 10 「讀取資料」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 3 | 概念 分錄 (Journal entries)；詞 記帳 |
| 5 | R25 初級會計(二)｜調整分錄練習 | 第 3 頁 / 5 「題目二：應付薪資與折舊」 | zh-Hant | 初級會計(二)｜會計與資訊管理學系｜管理學院 | 3 |  |
| 6 | R26 財務會計入門學習指南 | 第 2 頁 / 6 「The accounting equation」 | en | 初級會計(一)｜會計與資訊管理學系｜管理學院 | 1 | 概念 分錄 (Journal entries)；詞 記帳；跨語言 |

Source excerpts:
- 「把日記簿的分錄依科目轉記到分類帳，稱為過帳，之後才能編製試算表。」 — R23 slide 10
- 「交易進入系統後自動產生分錄、過帳並彙總成報表，人工的角色轉為檢查例外與審核。」 — R28 slide 9

Checks: ✅ gate passes · ✅ R24 in top 3 (rank 2) · ❌ R24 best passage in 2 (got 1) · ✅ R23 in top 5 (rank 1) · ✅ source excerpts shown

## E-UX2 · final check: design, with the everyday word 易用性 (rephrasing of E-UX1)

- Query: `AI 介面的易用性要注意什麼？` · persona P-CHEN
- Understood: concepts 可用性原則; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.61)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R33 AI 介面可用性檢查清單 | 第 3 頁 / 3 「Using the checklist」 | en | AI UI/UX設計｜AI創新設計學士學位學程｜設計暨藝術學院 | 3 | 概念 可用性原則 (Usability heuristics)；詞 介面、ai；跨語言 |
| 2 | R32 生成式AI原理與應用｜擴散模型與 Transformer 入門 | 投影片 8 / 10 「著作權與使用規範」 | zh-Hant | 生成式AI原理與應用｜AI創新設計學士學位學程｜設計暨藝術學院 | 10 | 詞 要注意、ai |
| 3 | R30 色彩學｜色彩模型 RGB、CMYK 與 HSV | 投影片 7 / 10 「色彩模型之間的轉換」 | zh-Hant | 色彩學｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 1 | 詞 要注意 |
| 4 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 9 / 10 「找出異常交易」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 3 |  |

Source excerpts: hidden (1 candidate sentences).

Checks: ✅ gate passes · ✅ R33 in top 1 (rank 1)

## E-UX3 · supporting demo: design, signed-out visitor (= E-UX2 as guest)

- Query: `AI 介面的易用性要注意什麼？` · persona P-GUEST
- Understood: concepts 可用性原則; types —; derivation false; language filter —; intro false
- Evidence gate: pass (coverage 0.61)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R33 AI 介面可用性檢查清單 | 第 3 頁 / 3 「Using the checklist」 | en | AI UI/UX設計｜AI創新設計學士學位學程｜設計暨藝術學院 | 3 | 概念 可用性原則 (Usability heuristics)；詞 介面、ai；跨語言 |
| 2 | R32 生成式AI原理與應用｜擴散模型與 Transformer 入門 | 投影片 8 / 10 「著作權與使用規範」 | zh-Hant | 生成式AI原理與應用｜AI創新設計學士學位學程｜設計暨藝術學院 | 10 | 詞 要注意、ai |
| 3 | R30 色彩學｜色彩模型 RGB、CMYK 與 HSV | 投影片 7 / 10 「色彩模型之間的轉換」 | zh-Hant | 色彩學｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 1 | 詞 要注意 |
| 4 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 9 / 10 「找出異常交易」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 3 |  |

Source excerpts: hidden (1 candidate sentences).

Checks: ✅ gate passes · ✅ R33 in top 1 (rank 1) · ✅ ≥ 1 cross-language results in top 1 (got 1)

## D-N5 · development: negative, Chinese (= D-N1); added 11 Dec for τ calibration, before the hybrid run

- Query: `區塊鏈的共識機制是什麼？` · persona P-CHEN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: **insufficient evidence** (coverage 0.31)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R32 生成式AI原理與應用｜擴散模型與 Transformer 入門 | 投影片 5 / 10 「Transformer 與注意力機制」 | zh-Hant | 生成式AI原理與應用｜AI創新設計學士學位學程｜設計暨藝術學院 | 1 | 詞 機制 |
| 2 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 10 / 12 「限制與注意事項」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 1 | 詞 區塊 |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate shows insufficient evidence

## D-N6 · development: negative, Chinese (= D-N2); added 11 Dec for τ calibration, before the hybrid run

- Query: `護理計畫要怎麼寫？` · persona P-CHEN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: **insufficient evidence** (coverage 0.00)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate shows insufficient evidence

## D-N7 · development: negative, Chinese (= D-N3); added 11 Dec for τ calibration, before the hybrid run

- Query: `莎士比亞十四行詩怎麼分析？` · persona P-CHEN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: **insufficient evidence** (coverage 0.18)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R15 電子學(二)｜期中複習指引 | 第 4 頁 / 4 「自我檢查清單」 | zh-Hant | 電子學(二)｜電機工程學系｜工學院 | 2 | 詞 分析 |
| 2 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 5 / 10 「樞紐分析」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 2 | 詞 分析 |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate shows insufficient evidence

## D-N8 · development: negative, Chinese, hospitality (no data in the corpus); added 11 Dec for τ calibration, before the hybrid run

- Query: `餐廳菜單怎麼設計比較吸引客人？` · persona P-CHEN
- Understood: concepts —; types —; derivation false; language filter —; intro false
- Evidence gate: **insufficient evidence** (coverage 0.13)

| # | Resource | Best passage | Lang | Where | Matches | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | R30 色彩學｜色彩模型 RGB、CMYK 與 HSV | 投影片 9 / 10 「設計實務」 | zh-Hant | 色彩學｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 3 | 詞 設計 |
| 2 | R34 統計學(一)｜敘述統計與資料視覺化 | 投影片 2 / 10 「平均數、中位數與眾數」 | zh-Hant | 統計學(一)｜會計與資訊管理學系｜管理學院 | 1 | 詞 比較 |
| 3 | R29 人工智慧與Python｜用 pandas 整理會計資料 | 投影片 8 / 10 「用直方圖看金額分布」 | zh-Hant | 人工智慧與Python｜會計與資訊管理學系｜管理學院 | 1 | 詞 比較 |
| 4 | R09 薄膜工程與實務｜PVD、CVD 與 ALD 比較 | 投影片 12 / 12 「本週重點」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 12 | 詞 比較 |
| 5 | R32 生成式AI原理與應用｜擴散模型與 Transformer 入門 | 投影片 9 / 10 「設計上的應用」 | zh-Hant | 生成式AI原理與應用｜AI創新設計學士學位學程｜設計暨藝術學院 | 1 | 詞 設計 |
| 6 | R01 半導體元件物理｜MOS 電容與臨界電壓推導 | 投影片 4 / 14 「累積」 | zh-Hant | 半導體元件物理｜半導體學士學位學程｜工學院 | 1 | 詞 吸引 |
| 7 | R10 濺鍍製程參數筆記 | 第 1 頁 / 3 「參數與薄膜品質」 | zh-Hant | 薄膜工程與實務｜半導體學士學位學程｜工學院 | 1 | 詞 比較 |
| 8 | R37 數位影像處理｜影像增強：直方圖與直方圖等化 | 投影片 8 / 12 「等化前後比較」 | zh-Hant | 數位影像處理｜多媒體數位內容學士學位學程｜設計暨藝術學院 | 1 | 詞 比較 |

Source excerpts: hidden (0 candidate sentences).

Checks: ✅ gate shows insufficient evidence
