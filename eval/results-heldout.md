# Held-out evaluation (2026-12-12)

Written by harness/heldout.mjs from eval/heldout.json (37 questions, written before they were first run and never used for tuning). Shipped search core; τ = 0.86 from src/search/config.ts; passage vectors public/data/vectors.bin; query vectors: the app's embedding worker in Chrome 158.0.8127.107, one query per call, 2026-12-12.

| | Keyword + concept | Hybrid |
| --- | --- | --- |
| Answerable questions: right answer in top 3 | 11 / 25 | 18 / 25 |
| Answerable questions: right answer first | 9 / 25 | 17 / 25 |
| Answerable questions with no answer at all | 13 | 6 |
| Chinese paraphrases, no glossary words: right answer in top 3 | 5 / 13 | 12 / 13 |
| English questions, Chinese material: right answer in top 3 | 2 / 7 | 2 / 7 |
| Short, abbreviated or misspelled: right answer in top 3 | 4 / 5 | 4 / 5 |
| Off-topic set N01–N11: answered (wrong) | 0 / 11 | 0 / 11 |
| Edge case B01 (no resource teaches it): answered (wrong) | yes (R29) | yes (R29) |
| Listed results (top 5) from a college unrelated to the question | 6 / 47 | 10 / 80 |

Edge cases are reported on their own: the off-topic result above covers N01–N11 only, so it is not a claim that nothing is ever answered wrongly.

## Per question

| ID | Group | Question | Expected (any of) | Keyword + concept: top 3 | Hybrid: top 3 | Best similarity |
| --- | --- | --- | --- | --- | --- | --- |
| P01 | paraphrase-zh | 為什麼加了雜質，半導體就比較會導電？ | R06, R07, R21, R17, R36 | R06, R09, R02 ✓ | R06, R02, R01 ✓ | 0.887 |
| P02 | paraphrase-zh | 電晶體開關的門檻電壓要怎麼算？ | R01, R03, R04, R22, R13 | — ✗ | R13, R04, R15 ✓ | 0.883 |
| P03 | paraphrase-zh | 晶片上的電路圖案是怎麼做出來的？ | R20 | — ✗ | R20, R13, R15 ✓ | 0.867 |
| P04 | paraphrase-zh | 鍍膜機台要怎麼抽真空、怎麼找漏氣？ | R12, R09, R10 | R20, R09, R21 ✓ | R09, R20, R12 ✓ | 0.903 |
| P05 | paraphrase-zh | 客戶先付錢、服務還沒提供，帳要怎麼記？ | R25, R26 | R24, R25, R23 ✓ | R23, R25, R24 ✓ | 0.884 |
| P06 | paraphrase-zh | 資產等於負債加權益是什麼意思？ | R23, R26, R27 | — ✗ | R23, R24, R29 ✓ | 0.898 |
| P07 | paraphrase-zh | 為什麼印出來的顏色跟螢幕上看到的不一樣？ | R30 | — ✗ | R30, R37, R31 ✓ | 0.897 |
| P08 | paraphrase-zh | AI 畫圖是怎麼做到的？ | R32 | — ✗ | — ✗ | 0.876 |
| P09 | paraphrase-zh | 怎麼用程式把很多筆交易資料整理成表格？ | R29 | — ✗ | R29, R24, R28 ✓ | 0.885 |
| P10 | paraphrase-zh | 平均數會不會被極端值影響？ | R34 | R34, R29, R10 ✓ | R34, R29, R23 ✓ | 0.892 |
| P11 | paraphrase-zh | 怎麼把一個訊號拆成不同頻率的成分？ | R18, R19, R31 | R19, R18, R30 ✓ | R19, R18, R37 ✓ | 0.859 |
| P12 | paraphrase-zh | 做 App 介面的時候要檢查哪些好不好用的問題？ | R33 | — ✗ | R33, R10, R29 ✓ | 0.872 |
| P13 | paraphrase-zh | 公司要怎麼避免員工自己核准自己的付款？ | R28 | — ✗ | R28, R25, R12 ✓ | 0.865 |
| E01 | english-to-zh | why does adding impurities make silicon conduct better | R06, R07, R21, R17, R36 | — ✗ | — ✗ | 0.808 |
| E02 | english-to-zh | how are circuit patterns transferred onto a wafer | R20, R21 | — ✗ | — ✗ | 0.800 |
| E03 | english-to-zh | sputtering vs evaporation for thin films | R09, R10, R21 | R09, R21, R20 ✓ | R21, R09, R10 ✓ | 0.809 |
| E04 | english-to-zh | what does assets = liabilities + equity mean | R23, R26, R27 | R23, R26, R27 ✓ | R26, R23, R27 ✓ | 0.891 |
| E05 | english-to-zh | my photo looks flat and washed out, how do I boost the contrast | R37, R31 | — ✗ | — ✗ | 0.796 |
| E06 | english-to-zh | mean or median for skewed salary data | R34 | — ✗ | — ✗ | 0.801 |
| E07 | english-to-zh | how to find a leak in a vacuum chamber | R12 | R21 ✗ | R21 ✗ | 0.821 |
| K01 | typo-short | histgram equalisation | R37, R31 | — ✗ | — ✗ | 0.786 |
| K02 | typo-short | mosfet vth | R01, R03, R04, R22, R13 | R13, R03, R16 ✓ | R03, R04, R16 ✓ | 0.824 |
| K03 | typo-short | CMYK | R30 | R30, R37, R31 ✓ | R30, R37, R31 ✓ | 0.842 |
| K04 | typo-short | pandas | R29 | R29 ✓ | R29 ✓ | 0.809 |
| K05 | typo-short | 借方 貸方 | R23, R24 | R23, R29, R26 ✓ | R23, R29, R24 ✓ | 0.899 |
| N01 | negative-campus | 宿舍網路要怎麼申請？ | none | — ✓ no answer | — ✓ no answer | 0.841 |
| N02 | negative-campus | 圖書館週末幾點關門？ | none | — ✓ no answer | — ✓ no answer | 0.843 |
| N03 | negative-campus | 怎麼申請清寒獎學金？ | none | — ✓ no answer | — ✓ no answer | 0.838 |
| N04 | negative-campus | 學校附近有什麼好吃的餐廳？ | none | — ✓ no answer | — ✓ no answer | 0.820 |
| N05 | negative-campus | how do I register for courses next semester | none | — ✓ no answer | — ✓ no answer | 0.804 |
| N06 | negative-campus | 期中考時間什麼時候公布？ | none | — ✓ no answer | — ✓ no answer | 0.845 |
| N07 | negative-topic | 微積分的極限要怎麼算？ | none | — ✓ no answer | — ✓ no answer | 0.859 |
| N08 | negative-topic | 供給與需求曲線是什麼？ | none | — ✓ no answer | — ✓ no answer | 0.842 |
| N09 | negative-topic | 日文五十音怎麼背比較快？ | none | — ✓ no answer | — ✓ no answer | 0.843 |
| N10 | negative-topic | how does photosynthesis work | none | — ✓ no answer | — ✓ no answer | 0.836 |
| N11 | negative-topic | 機器學習的過擬合是什麼？ | none | — ✓ no answer | — ✓ no answer | 0.836 |
| B01 | edge-case | Python 的 for 迴圈怎麼寫？ | none | R29 ✗ answered | R29 ✗ answered | 0.853 |

## Limitations

- 37 questions written by the same author as the content; still optimistic about real use.
- The corpus is tiny (216 passages, median 54 characters); real lecture material is longer and noisier.
- Expected answers are strict: a listed result outside the expected set is not necessarily irrelevant.
- Query vectors come from one Chrome version; other browsers or devices can give slightly different numbers.
