# τ calibration (2026-12-11)

Written by scripts/calibrate.mjs from eval/vectors-browser.json: passages: scripts/embed.mjs (Node, one per call); queries: the app's worker in Chrome 158.0.8127.107. Development queries only; τ is the hybrid evidence threshold (AI_ARCHITECTURE.md §5.2a).

```
D-P1  pass  best sim 0.822  (passes by concept/words)  MOS capacitor inversion
D-P2  pass  best sim 0.821  (passes by concept/words)  CVD vs ALD step coverage
D-P3  pass  best sim 0.889  (passes by concept/words)  借貸法則 例題
D-P4  pass  best sim 0.782  (passes by concept/words)  diffusion model basics
D-N1  fail  best sim 0.780    blockchain consensus
D-N2  fail  best sim 0.770    nursing care plan template
D-N3  fail  best sim 0.748    Shakespeare sonnet analysis
D-N4  fail  best sim 0.800    protein folding
D-N5  fail  best sim 0.829    區塊鏈的共識機制是什麼？
D-N6  fail  best sim 0.837    護理計畫要怎麼寫？
D-N7  fail  best sim 0.825    莎士比亞十四行詩怎麼分析？
D-N8  fail  best sim 0.824    餐廳菜單怎麼設計比較吸引客人？

min positive sim needing the dense condition: Infinity · max negative sim: 0.837
τ values that pass all 12 development checks (0.800–0.900, step 0.005): 0.84, 0.845, 0.85, 0.855, 0.86, 0.865, 0.87, 0.875, 0.88, 0.885, 0.89, 0.895, 0.9
```

## Results listed on similarity alone (τ ≥ 0.845)

A reviewer marks each as relevant or not; τ should sit above the irrelevant ones that matter (the demo queries) without dropping the everyday questions that need meaning.

| Query | Question | Passage | Unit title | Similarity |
| --- | --- | --- | --- | --- |
| E-ACC1 | 公司付了這個月的水電費，帳要怎麼記？ | R25 page 4 | 題目三：預收收入 | 0.874 |
| C-SEMI1 | 電晶體什麼時候會導通？ | R01 slide 7 | 強反轉時的能帶圖 | 0.872 |
| D-P3 | 借貸法則 例題 | R25 page 3 | 題目二：應付薪資與折舊 | 0.869 |
| C-SEMI1 | 電晶體什麼時候會導通？ | R02 slide 6 | 費米–狄拉克分布 | 0.866 |
| E-UX2 | AI 介面的易用性要注意什麼？ | R29 slide 9 | 找出異常交易 | 0.865 |
| E-UX3 | AI 介面的易用性要注意什麼？ | R29 slide 9 | 找出異常交易 | 0.865 |
| E-ACC2 | 用現金買了一台設備，帳要記在哪一邊？ | R29 slide 3 | 資料清理 | 0.864 |
| C-ACC2 | 期末調整分錄怎麼做 | R29 slide 5 | 樞紐分析 | 0.863 |
| Q08 | 調整分錄 練習 | R37 slide 7 | 計算範例：8 個灰階、100 個像素 | 0.862 |
| H-2 | 調整分錄 練習 | R37 slide 7 | 計算範例：8 個灰階、100 個像素 | 0.862 |
| E-ACC2 | 用現金買了一台設備，帳要記在哪一邊？ | R28 slide 4 | 支出循環 | 0.861 |
| Q22 | MOSFET 次臨界 基體效應 筆記 | R07 page 2 | 例題 | 0.861 |
| E-ACC1 | 公司付了這個月的水電費，帳要怎麼記？ | R23 slide 9 | 分錄範例二 | 0.861 |
| C-SEMI1 | 電晶體什麼時候會導通？ | R06 slide 7 | p 型的載子濃度 | 0.861 |
| Q08 | 調整分錄 練習 | R15 page 4 | 自我檢查清單 | 0.860 |
| H-2 | 調整分錄 練習 | R15 page 4 | 自我檢查清單 | 0.860 |
| C-ACC2 | 期末調整分錄怎麼做 | R15 page 4 | 自我檢查清單 | 0.860 |
| Q22 | MOSFET 次臨界 基體效應 筆記 | R06 slide 6 | n 型的載子濃度 | 0.860 |
| Q19a | 電子學(一) 第9週講義 | R21 page 2 | 元件與電路 | 0.859 |
| Q19b | 電子學(一) 第9週講義 | R21 page 2 | 元件與電路 | 0.859 |
| Q19c | 電子學(一) 第9週講義 | R21 page 2 | 元件與電路 | 0.859 |
| Q23 | Python 直方圖等化 照片太暗 | R32 slide 4 | 用文字控制影像 | 0.859 |
| C-SEMI1 | 電晶體什麼時候會導通？ | R03 page 3 | 推導的順序 | 0.859 |
| E-ACC3 | 跟廠商買東西，付款前要先核對哪些單據？ | R23 slide 7 | 複式簿記 | 0.858 |
| E-ACC1 | 公司付了這個月的水電費，帳要怎麼記？ | R28 slide 4 | 支出循環 | 0.858 |
| Q08 | 調整分錄 練習 | R12 page 4 | 漏氣檢測：壓力上升法 | 0.857 |
| H-2 | 調整分錄 練習 | R12 page 4 | 漏氣檢測：壓力上升法 | 0.857 |
| E-ACC1 | 公司付了這個月的水電費，帳要怎麼記？ | R29 slide 3 | 資料清理 | 0.856 |
| C-SEMI1 | 電晶體什麼時候會導通？ | R13 page 4 | 萃取臨界電壓 | 0.856 |
| Q08 | 調整分錄 練習 | R29 slide 9 | 找出異常交易 | 0.856 |
| H-2 | 調整分錄 練習 | R29 slide 9 | 找出異常交易 | 0.856 |
| Q12 | 色彩模型 RGB CMYK | R20 slide 1 | 本週目標 | 0.856 |
| Q09 | 真空腔體 漏氣檢測 | R13 page 4 | 萃取臨界電壓 | 0.855 |
| C-IMG3 | 怎麼讓灰灰暗暗的照片變清楚 | R20 slide 5 | 對準與疊對 | 0.855 |
| C-GENAI1 | 生成式 AI 怎麼產生圖片？ | R37 slide 7 | 計算範例：8 個灰階、100 個像素 | 0.854 |
| H-EN4 | 生成式 AI 怎麼產生圖片？ | R37 slide 7 | 計算範例：8 個灰階、100 個像素 | 0.854 |
| C-IMG2 | 照片太暗、對比度很低，怎麼讓細節變清楚？ | R20 slide 5 | 對準與疊對 | 0.854 |
| Q24 | 照片太暗、對比度很低，怎麼讓細節變清楚？ | R20 slide 5 | 對準與疊對 | 0.854 |
| C-IMG5 | 直方圖等化 | R23 slide 7 | 複式簿記 | 0.854 |
| C-SEMI1 | 電晶體什麼時候會導通？ | R07 page 2 | 例題 | 0.854 |
| Q08 | 調整分錄 練習 | R34 slide 4 | 次數分配表 | 0.853 |
| H-2 | 調整分錄 練習 | R34 slide 4 | 次數分配表 | 0.853 |
| C-SEMI1 | 電晶體什麼時候會導通？ | R15 page 4 | 自我檢查清單 | 0.853 |
| E-ACC5 | 付水電費要怎麼記帳？ | R25 page 3 | 題目二：應付薪資與折舊 | 0.853 |
| Q12 | 色彩模型 RGB CMYK | R18 slide 6 | 複數形式 | 0.852 |
| Q22 | MOSFET 次臨界 基體效應 筆記 | R37 slide 7 | 計算範例：8 個灰階、100 個像素 | 0.852 |
| C-ACC2 | 期末調整分錄怎麼做 | R10 page 2 | 實驗記錄方式 | 0.852 |
| H-1 | 照片太暗、對比度低 | R29 slide 3 | 資料清理 | 0.852 |
| H-1 | 照片太暗、對比度低 | R20 slide 4 | 曝光與解析度 | 0.852 |
| Q08 | 調整分錄 練習 | R32 slide 4 | 用文字控制影像 | 0.852 |
| H-2 | 調整分錄 練習 | R32 slide 4 | 用文字控制影像 | 0.852 |
| E-ACC1 | 公司付了這個月的水電費，帳要怎麼記？ | R26 page 3 | The main financial statements | 0.852 |
| Q19a | 電子學(一) 第9週講義 | R37 slide 7 | 計算範例：8 個灰階、100 個像素 | 0.851 |
| Q19b | 電子學(一) 第9週講義 | R37 slide 7 | 計算範例：8 個灰階、100 個像素 | 0.851 |
| Q19c | 電子學(一) 第9週講義 | R37 slide 7 | 計算範例：8 個灰階、100 個像素 | 0.851 |
| Q08 | 調整分錄 練習 | R10 page 2 | 實驗記錄方式 | 0.851 |
| H-2 | 調整分錄 練習 | R10 page 2 | 實驗記錄方式 | 0.851 |
| Q22 | MOSFET 次臨界 基體效應 筆記 | R02 slide 10 | 溫度的影響 | 0.851 |
| C-IMG5 | 直方圖等化 | R32 slide 9 | 設計上的應用 | 0.851 |
| C-IMG3 | 怎麼讓灰灰暗暗的照片變清楚 | R32 slide 4 | 用文字控制影像 | 0.851 |
| Q08 | 調整分錄 練習 | R31 page 2 | 手算練習 | 0.851 |
| H-2 | 調整分錄 練習 | R31 page 2 | 手算練習 | 0.851 |
| F-HIST2 | 累積相對次數 | R18 slide 2 | 傅立葉級數 | 0.850 |
| Q23 | Python 直方圖等化 照片太暗 | R20 slide 5 | 對準與疊對 | 0.850 |
| Q06 | 摻雜 載子濃度 | R10 page 1 | 參數與薄膜品質 | 0.850 |
| H-3 | MOSFET 臨界電壓推導 | R02 slide 5 | 電子與電洞 | 0.850 |
| Q09 | 真空腔體 漏氣檢測 | R20 slide 10 | 常見缺陷 | 0.850 |
| D-P3 | 借貸法則 例題 | R15 page 2 | 必會的觀念 | 0.850 |
| Q23 | Python 直方圖等化 照片太暗 | R13 page 4 | 萃取臨界電壓 | 0.849 |
| C-DATA1 | 怎麼看一組資料的分布？ | R23 slide 11 | 試算表 | 0.849 |
| H-3 | MOSFET 臨界電壓推導 | R06 slide 6 | n 型的載子濃度 | 0.849 |
| Q09 | 真空腔體 漏氣檢測 | R15 page 4 | 自我檢查清單 | 0.849 |
| C-IMG1 | 照片太暗，細節看不清楚，要怎麼調整？ | R20 slide 5 | 對準與疊對 | 0.848 |
| Q23 | Python 直方圖等化 照片太暗 | R23 slide 11 | 試算表 | 0.848 |
| F-HIST1 | 直方圖 | R23 slide 5 | 借方與貸方 | 0.848 |
| Q26 | 直方圖 | R23 slide 5 | 借方與貸方 | 0.848 |
| D-P3 | 借貸法則 例題 | R37 slide 7 | 計算範例：8 個灰階、100 個像素 | 0.848 |
| Q12 | 色彩模型 RGB CMYK | R01 slide 13 | C–V 曲線 | 0.848 |
| H-3 | MOSFET 臨界電壓推導 | R07 page 1 | 公式整理 | 0.848 |
| C-IMG5 | 直方圖等化 | R13 page 4 | 萃取臨界電壓 | 0.848 |
| E-DATA1 | 怎麼找出帳上金額異常的交易？ | R07 page 3 | 容易錯的地方 | 0.848 |
| C-SEMI1 | 電晶體什麼時候會導通？ | R20 slide 11 | 與薄膜沉積的關係 | 0.847 |
| H-3 | MOSFET 臨界電壓推導 | R20 slide 5 | 對準與疊對 | 0.847 |
| Q22 | MOSFET 次臨界 基體效應 筆記 | R20 slide 7 | 乾蝕刻 | 0.847 |
| C-ACC2 | 期末調整分錄怎麼做 | R34 slide 4 | 次數分配表 | 0.847 |
| Q22 | MOSFET 次臨界 基體效應 筆記 | R12 page 4 | 漏氣檢測：壓力上升法 | 0.847 |
| C-IMG5 | 直方圖等化 | R18 slide 1 | 本章目標 | 0.847 |
| Q12 | 色彩模型 RGB CMYK | R09 slide 3 | 評估薄膜的指標 | 0.846 |
| C-IMG2 | 照片太暗、對比度很低，怎麼讓細節變清楚？ | R29 slide 3 | 資料清理 | 0.846 |
| Q24 | 照片太暗、對比度很低，怎麼讓細節變清楚？ | R29 slide 3 | 資料清理 | 0.846 |
| C-ACC2 | 期末調整分錄怎麼做 | R37 slide 7 | 計算範例：8 個灰階、100 個像素 | 0.846 |
| C-IMG1 | 照片太暗，細節看不清楚，要怎麼調整？ | R29 slide 3 | 資料清理 | 0.846 |
| Q22 | MOSFET 次臨界 基體效應 筆記 | R10 page 2 | 實驗記錄方式 | 0.846 |
| Q19a | 電子學(一) 第9週講義 | R04 page 1 | Problems 1–2 | 0.846 |
| Q19b | 電子學(一) 第9週講義 | R04 page 1 | Problems 1–2 | 0.846 |
| Q19c | 電子學(一) 第9週講義 | R04 page 1 | Problems 1–2 | 0.846 |
| C-IMG1 | 照片太暗，細節看不清楚，要怎麼調整？ | R32 slide 7 | 限制 | 0.846 |
| C-IMG3 | 怎麼讓灰灰暗暗的照片變清楚 | R29 slide 3 | 資料清理 | 0.846 |
| E-ACC5 | 付水電費要怎麼記帳？ | R10 page 2 | 實驗記錄方式 | 0.846 |
| E-UX2 | AI 介面的易用性要注意什麼？ | R20 slide 5 | 對準與疊對 | 0.846 |
| E-UX3 | AI 介面的易用性要注意什麼？ | R20 slide 5 | 對準與疊對 | 0.846 |
| Q08 | 調整分錄 練習 | R33 page 3 | Using the checklist | 0.846 |
| H-2 | 調整分錄 練習 | R33 page 3 | Using the checklist | 0.846 |
| E-ACC5 | 付水電費要怎麼記帳？ | R07 page 3 | 容易錯的地方 | 0.846 |
| F-HIST2 | 累積相對次數 | R32 slide 5 | Transformer 與注意力機制 | 0.846 |
| Q02 | Find materials related to semiconductor doping. | R16 record 0 | Sedra & Smith《Microelectronic Circuits》 | 0.846 |
| Q09 | 真空腔體 漏氣檢測 | R01 slide 5 | 空乏 | 0.845 |
| E-ACC2 | 用現金買了一台設備，帳要記在哪一邊？ | R02 slide 9 | 能帶圖怎麼看 | 0.845 |
| C-IMG1 | 照片太暗，細節看不清楚，要怎麼調整？ | R10 page 3 | 常見問題 | 0.845 |

τ = 0.85: 64 similarity-only listings

τ = 0.855: 33 similarity-only listings

τ = 0.86: 16 similarity-only listings

τ = 0.865: 6 similarity-only listings

τ = 0.87: 2 similarity-only listings
