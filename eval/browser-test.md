# Browser test (2026-12-12)

Written by scripts/browser-test.mjs. Chrome 158.0.8127.107, headless, on a 2-CPU linux build machine without a GPU, served by `vite preview` (production build). Timings depend on the machine and the network; they show the sequence, not phone or classroom performance.

## First visit without consent (D-71)

Before consent: status consent, mode 「關鍵字＋概念」, consent card shown: yes, requests to Hugging Face: 0. After 「下載並啟用（約 135 MB）」: ready in 9.4 s.

## First visit (empty cache)

| Step | Result |
| --- | --- |
| Keyword + concept results on screen | 0.7 s after navigation; mode: 關鍵字＋概念 |
| Model files downloaded and checked | 135.4 MB in 6.4 s (sha256 and size of each file) |
| Model loaded / warm-up | 2.6 s / 0.2 s (1 thread: no cross-origin isolation on a static host) |
| List re-ranked once, mode 混合檢索 | 10.3 s after navigation |
| Top rows before → after | R37 3, R31 4, R30 6, R18 10, R34 7 → R37 2, R31 4, R30 6, R34 7, R18 10 |
| Hosts contacted | localhost:4173, huggingface.co, us.aws.cdn.hf.co |
| Renderer memory (RSS, page + worker) | 301 MB before the model, 1133 MB after |

## Query embedding in the worker

66 test queries, one per call: median 38 ms, 90th percentile 63 ms, max 101 ms. Vectors saved to eval/vectors-browser.json for the τ calibration (eval/browser-calibration.md).

| Demo query | Mode | Top rows (similarity) | Source excerpts |
| --- | --- | --- | --- |
| Q24 | hybrid | R37 s2 (0.883), R31 p4 (0.872), R30 s6 (0.866), R34 s7 (0.837), R18 s10 (0.827) | R37 slide 2; R31 page 4 |
| Q25 | hybrid | R09 s1 (0.823), R21 p3 (0.796), R10 p3 (0.739) | R09 slide 1; R09 slide 9 |
| E-ACC1 | hybrid | R24 p2 (0.893), R25 p4 (0.874), R23 s9 (0.861) | not shown (gate or fewer than 2 sentences) |
| E-DATA1 | hybrid | R29 s9 (0.887), R24 p1 (0.855), R28 s3 (0.863), R23 s7 (0.856), R25 p1 (0.847), R12 p5 (0.821) | not shown (gate or fewer than 2 sentences) |

## Second visit (model from the browser cache)

Results on screen 0.5 s; model ready and list re-ranked 3.9 s after reload (load 2.7 s, warm-up 0.3 s). Requests to Hugging Face during the reload: 0. Renderer memory: 1105 MB.

## Phone layout (emulated)

Emulated: layout, touch and 4× slower main thread. The worker is not throttled, so model timings here are not phone timings. 390 × 844 (measured against 390 px): horizontal overflow 0 px on Search, 0 px on Home; first results 1.7 s; a keyword search on the 4× slower main thread took 80 ms; final mode: 混合檢索：語意＋關鍵字. Screenshots: qa/ (not committed).

## Model host blocked

Status failed (network); mode reads 「關鍵字＋概念（語意模型無法載入）」 (expected 「關鍵字＋概念（語意模型無法載入）」); results still shown: R37 3, R31 4, R30 6, R18 10, R34 7. About, row 1: 多語言語意搜尋 · 未啟用 · 瀏覽器內的 multilingual-e5-small 模型，查詢不會離開你的裝置.

## Corrupted model file

tokenizer.json served with the right size and wrong bytes: status failed, tokenizer.json: sha256 480124bf808b…, expected 0b44a9d7b51c…. Files in the cache afterwards: config.json, tokenizer_config.json (the bad file was not stored). Mode: 「關鍵字＋概念（語意模型無法載入）」.

## 只用關鍵字＋概念 switched on

Status off; mode 「關鍵字＋概念（已關閉語意模型）」; requests to Hugging Face: 0.
