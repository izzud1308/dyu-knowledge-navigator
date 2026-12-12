# Licenses and sources: DYU Knowledge Navigator 大葉知識導航

Checked 2026-12-12. This is a student competition prototype, not an official Da-Yeh University service.

## 1. Project code

The author (an individual participant) has not chosen a license for the project's own code yet. Until it does, the code is shared for the competition review only.

## 2. Demo content (`content/`)

| Content | Who made it | License |
| --- | --- | --- |
| Synthetic course slides, exercises and labs (`provenance: synthetic_demo`) | The author, drafted with AI assistance and labeled 合成示範 in the app | CC BY 4.0 |
| Student notes, glossary and study guides (`original_demo`) | The author, written in the voice of fictional students | CC BY 4.0 or CC BY-NC 4.0, as each file's `license_id` states |
| Restricted and DYU-internal stand-ins R14 and R15 (`simulated_integration`) | The author; they stand in for lecturer material and are labeled as a simulated connection | Labeled `ALL-RIGHTS-RESERVED` and `DYU-INTERNAL` to exercise the permission rules |
| Figures for R37 (`content/figures/`) | The author: a synthetic night scene, equalized with OpenCV | CC BY 4.0, with R37 |
| Sample contribution PDFs R35 and R38 (`content/samples/`) | The author, printed from Markdown written by the author | Same as the submissions they belong to |

**Not included:** any real lecturer's material, any student's real work, any exam, and any text from a commercial or OpenStax textbook.
Instructors appear as 示範教師 A/B (Demo Lecturer A/B), and every person in the app is fictional.

## 3. Records that point to outside works (no text stored)

| Record | Work | Why it is only a record |
| --- | --- | --- |
| R27 | OpenStax, *Principles of Accounting, Volume 1: Financial Accounting* (CC BY-NC-SA 4.0), https://openstax.org/details/books/principles-financial-accounting | OpenStax pages say its books may not be ingested into large language models or generative AI offerings without OpenStax's permission. Navigator stores a description written by the author and the link only. |
| R36 | OpenStax, *University Physics Volume 3*, §9.6 Semiconductors and Doping (CC BY-NC-SA 4.0), https://openstax.org/books/university-physics-volume-3/pages/9-6-semiconductors-and-doping | Same as R27 |
| R16, R17 | Sedra & Smith, *Microelectronic Circuits*; Neamen, *Semiconductor Physics and Devices* | Commercial textbooks: a bibliographic record and a description written by the author only |

The record notes carry OpenStax's line "Access for free at openstax.org". The OpenStax name appears only to identify the publisher; OpenStax logos and book covers are not used.

## 4. Public facts about DYU

College, department and course names come from DYU's overview of academic units (https://www.dyu.edu.tw/overview.html, checked 2026-12-10) and the Ministry of Education's ColleGo pages, each with the date it was checked (`content/atlas/units_overview.json`, `unit_sources.json`). Names are used as facts. No DYU logo or official artwork is used; the app icon is the author's own.

## 5. Model (downloaded by the browser, not distributed)

`Xenova/multilingual-e5-small` (ONNX conversion of `intfloat/multilingual-e5-small`), MIT License, revision `761b726dd34fb83930e26aab4e9ac3899aa1fa78`. The browser downloads it from Hugging Face only after the user agrees. Model files are not in the repository or the ZIP.

## 6. Third-party software in the web app

| Package | Version | License |
| --- | --- | --- |
| react, react-dom | 19.3.1 | MIT |
| react-router-dom | 7.18.7 | MIT |
| @radix-ui (checkbox, dialog, dropdown-menu, radio-group, switch, tabs) | 1.x–2.x | MIT |
| zustand | 5.1.0 | MIT |
| katex (including its fonts) | 0.16.47 | MIT |
| lucide-react | 0.544.0 | ISC |
| pdfjs-dist | 4.10.38 | Apache-2.0 |
| @huggingface/transformers | 3.8.1 | Apache-2.0 |
| onnxruntime-web (served from `public/ort/`, copied at build time) | 1.22.0-dev | MIT |

Their own small dependencies are MIT, ISC, BSD or Apache-2.0. Build and test tools (Vite, Tailwind CSS, TypeScript, Vitest, playwright-core) are MIT or Apache-2.0 and are not part of the site. The full license texts are in each package under `node_modules/` after `npm install`.

## 7. Fonts (loaded from Google Fonts, not distributed)

IBM Plex Sans, IBM Plex Mono, Noto Sans TC and Noto Serif TC: SIL Open Font License 1.1. Without internet access the app falls back to system fonts.
