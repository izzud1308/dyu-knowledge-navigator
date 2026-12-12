# Data and Metadata Schema

Status: Phase 3, updated in Phase 4 · Date: 2026-12-11

**Storage by stage:**
- **Prototype:** versioned JSON and Markdown files in the repository, compiled at build time into `public/data/`. Runtime state (contributions, reviews, collections) lives in the browser (IndexedDB or localStorage).
- **Future:** PostgreSQL with full-text search and pgvector (§9).

The same logical model serves both, so the prototype can migrate without redesign.

---

## 1. Entity relationship overview

```mermaid
erDiagram
  COLLEGE ||--o{ UNIT : contains
  UNIT ||--o{ COURSE : offers
  COURSE ||--o{ COURSE_OFFERING : "runs in semester"
  COURSE }o--o{ COURSE : course_relation
  COURSE }o--o{ CONCEPT : covers
  CONCEPT }o--o{ CONCEPT : concept_edge
  RESOURCE }o--o| COURSE_OFFERING : "belongs to"
  RESOURCE }o--|| LICENSE : "licensed under"
  RESOURCE ||--o{ CHUNK : "split into"
  CHUNK }o--o{ CONCEPT : tagged
  CHUNK ||--o| VECTOR : embedded
  PERSON ||--o{ RESOURCE : contributes
  PERSON ||--o{ SUBMISSION : submits
  SUBMISSION ||--o| RESOURCE : "becomes on approval"
  PERSON ||--o{ COLLECTION : owns
  COLLECTION ||--o{ COLLECTION_ITEM : holds
  RESOURCE ||--o{ REPORT : "reported in"
```

---

## 2. Shared enumerations

| Enum | Values | Notes |
| --- | --- | --- |
| `lang` | `zh-Hant`, `en`, `mixed` | Detected by CJK ratio; editable |
| `semester` | `YYY-T`, e.g. `114-1` | ROC academic year plus term (1 = fall, 2 = spring) |
| `resource_type` | `slides`, `note`, `study_guide`, `exercises`, `lab`, `exam_material`, `textbook`, `oer`, `reference`, `glossary` | `exam_material` only when released by the lecturer (GOVERNANCE.md §4) |
| `provenance` | `official_public`, `open_licensed`, `original_demo`, `synthetic_demo`, `simulated_integration` | The brief's real / open / original / synthetic flag. Shown as a badge on every resource. |
| `representation` | `full_text`, `excerpt`, `metadata_only`, `link_only` | What Navigator holds. `metadata_only` and `link_only` have no chunks. |
| `access` | `public`, `dyu_internal`, `course_restricted`, `private` | Enforced before retrieval (GOVERNANCE.md §5) |
| `field_status` | `verified`, `curated`, `ai_suggested`, `confirmed`, `unverified` | Recorded per field for metadata that AI can touch |
| `edge_provenance` | `curriculum_sequence`, `prerequisite_stated`, `syllabus_stated`, `curated`, `ai_inferred` | Solid styling for the first four; dashed for `ai_inferred` |
| `submission_status` | `draft`, `pending_review`, `approved`, `rejected`, `withdrawn` | Only `approved` is indexed |
| `role` | `guest`, `student`, `reviewer`, `coordinator`, `lecturer`, `admin` | Prototype personas carry one or more roles |

Display labels for provenance (zh / en). Phase 4 badges use the short form; banners and tooltips use the long form.

| Value | 中文 (long) | English (long) | Badge (zh / en) |
| --- | --- | --- | --- |
| `official_public` | 官方公開資料 | Official public data | 官方公開資料 / Official public data |
| `open_licensed` | 開放授權資源 | Open licensed | 開放授權 / Open licensed |
| `original_demo` | 作者原創示範 | Original demo content | 作者原創 / Original demo |
| `synthetic_demo` | 合成示範內容 | Synthetic demo content | 合成示範 / Synthetic demo |
| `simulated_integration` | 模擬系統串接 | Simulated integration | 模擬串接 / Simulated integration |

---

## 3. Institutional and Atlas entities (from official public sources)

### `colleges.json`
| Field | Type | Required | Example |
| --- | --- | --- | --- |
| `id` | string | yes | `COL-ENG` |
| `name_zh` | string | yes | `工學院` |
| `name_en` | string | yes | `College of Engineering` |
| `name_en_status` | `official` \| `working` | yes | `working` |
| `source_url` | url | yes | DYU overview page |
| `verified_at` | date | yes | `2026-12-09` |

### `units.json` (departments, degree programs, graduate institutes, centers)
| Field | Type | Required | Example |
| --- | --- | --- | --- |
| `id` | string | yes | `U-SEMI` |
| `college_id` | string \| null | yes | `COL-ENG` (null for non-college units such as the General Education Center) |
| `name_zh` / `name_en` | string | yes | `半導體學士學位學程` / `Bachelor Program in Semiconductor` |
| `name_en_status` | enum | yes | `working` |
| `unit_type` | `department` \| `bachelor_program` \| `international_program` \| `graduate_institute` \| `center` | yes | `bachelor_program` |
| `collego_code` | string | no | `042083` |
| `tracks` | string[] | no | EE: semiconductor and optoelectronics; intelligent systems |
| `source_url`, `verified_at` | | yes | |
| `notes` | string | no | e.g. "merger status unconfirmed" |

### `courses.json`
| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `id` | string | yes | `SEMI-DEVPHY` (unit prefix plus short code) |
| `unit_id` | string | yes | |
| `name_zh` | string | yes | Exactly as in the source |
| `name_en` + `name_en_status` | string, enum | yes | Working translation unless an official one is found |
| `year_level` | 1–4 \| null | yes | null when the source gives none |
| `required` | `required` \| `elective` \| `unknown` | yes | |
| `credits` | number \| null | no | Only if stated in the source |
| `curriculum_source` | string | yes | e.g. "ColleGo course map (updated 2026-10-29)", "EE 2019-intake curriculum plan" |
| `source_url`, `verified_at` | | yes | |
| `current_status` | `listed_current` \| `older_plan_only` | yes | Flags courses known only from older plans |

### `course_offerings.json` (simulated)
| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | `OFF-SEMI-DEVPHY-114-1` |
| `course_id`, `semester` | string | |
| `instructor_display` | string | Always a placeholder such as `示範教師 A / Demo Lecturer A`. Never a real name. |
| `simulated` | `true` | Offerings are illustrative; they do not claim the course ran that semester |

### `concepts.json`
| Field | Type | Required | Example |
| --- | --- | --- | --- |
| `id` | string | yes | `K-VT` |
| `label_zh` / `label_en` | string | yes | `臨界電壓` / `Threshold voltage` |
| `aliases_zh` | string[] | yes | `["閾值電壓","臨限電壓","起始電壓"]` |
| `aliases_en` | string[] | yes | `["threshold voltage","turn-on voltage"]` |
| `symbols` | string[] | no | `["V_T","V_{TH}","Vth"]` |
| `definition_zh` / `definition_en` | string | yes | One or two sentences |
| `definition_source` | `author_written` \| url | yes | Shown under the definition |
| `domain` | string | yes | `semiconductor_devices`, `thin_film_process`, `accounting`, `image_processing`… |
| `level` | `intro` \| `intermediate` \| `advanced` | yes | Used by the "introductory" intent |

### `concept_edges.json`
| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | `E-0001` |
| `from`, `to` | concept id | Directed |
| `type` | `prerequisite_of` \| `part_of` \| `related_to` | `related_to` is symmetric in the UI |
| `provenance` | `curated` \| `ai_inferred` \| `syllabus_stated` | |
| `score` | number \| null | Only for `ai_inferred`; produced by `relate.ts`, never typed by hand |
| `evidence` | string \| chunk ids | Why the edge exists |
| `status` | `accepted` \| `proposed` \| `rejected` | `proposed` AI edges show dashed; rejected edges are hidden |
| `reviewed_by`, `reviewed_at` | | Set when a human accepts or rejects |

### `course_concepts.json` (`covers`)
| Field | Notes |
| --- | --- |
| `course_id`, `concept_id` | |
| `provenance` | `curated` (prototype: "curated by the author from the course title; syllabus not checked"), `syllabus_stated` (future), `ai_inferred` |
| `score`, `evidence` | As above |

### `course_relations.json`
| Field | Notes |
| --- | --- |
| `from_course`, `to_course` | |
| `type` | `sequence` (e.g. 電子學(一) → 電子學(二); year order in a course map) \| `related` |
| `provenance` | `curriculum_sequence` (verified from an official source) \| `prerequisite_stated` (from a syllabus field; none collected yet) \| `ai_inferred` |
| `source_url` | Required for `curriculum_sequence` |

---

## 4. Resource and passage entities

### `resources.json`: all metadata required by the brief
| Field | Type | Required | Status tracked? | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes | — | `R01` |
| `title_zh`, `title_en` | string | at least one | yes | |
| `type` | resource_type | yes | yes | |
| `college_id`, `unit_id`, `program_id` | string \| null | yes | — | Derived from the course where present |
| `course_id` | string \| null | yes | yes | null for external OER |
| `external_course` | string \| null | no | — | e.g. MIT 6.012 |
| `semester` | semester \| null | yes | yes | |
| `lang` | lang | yes | yes | |
| `contributor_id` | person id | yes | — | Fictional persona or "author" |
| `author_display` | string | yes | — | For OER: the original creators, exactly as the source requires |
| `instructor_display` | string \| null | no | — | Placeholder only |
| `concept_ids` | string[] | yes | yes | Resource-level summary of chunk tags |
| `page_count` / `slide_count` | int | yes | — | |
| `source` | object | yes | — | `{kind, url?, retrieved_at?, revision?}`, where `kind` is one of `author`, `oer`, `dyu_public`, `simulated_tronclass` |
| `license_id` | string | yes | — | Must exist in `licenses.json` |
| `attribution_text` | string | yes for CC | — | Rendered on every view |
| `access` | access | yes | — | |
| `access_course_id` | string | if `course_restricted` | — | |
| `provenance` | provenance | yes | — | |
| `representation` | representation | yes | — | |
| `external_ai_ok` | bool | yes | — | May passages go to an external LLM? (GOVERNANCE.md §6) |
| `ingest_allowed` | bool | yes | — | `false` for sources whose terms forbid AI ingestion (OpenStax) |
| `synthetic_banner` | bool | yes | — | `true` for `synthetic_demo` and `simulated_integration` |
| `has_math`, `has_figures` | bool | yes | — | Derived at ingest |
| `authoring_note` | string | yes for demo content | — | e.g. "Written by the author, AI-assisted, technically reviewed by the author on [date]" |
| `description` | string | yes for link-only and bibliographic records | — | What the resource covers. **Indexed** as the record's only passage, so it holds subject matter only |
| `record_note` | string | no | — | Rights or admin notes for records ("Link record only: OpenStax does not allow…"). Shown in the info panel, **never indexed**: in R27 and R36 this sentence made every question containing "AI" list two unrelated textbooks |
| `created_at`, `updated_at` | datetime | yes | — | |
| `field_status` | map field → field_status | yes | — | e.g. `{"course_id":"confirmed","concept_ids":"ai_suggested"}` |

### Content source files (`content/resources/R01.md`)
YAML front-matter holds the resource fields. The body holds pages or slides:

```markdown
---
id: R01
title_zh: 半導體元件物理｜MOS 電容與臨界電壓推導
title_en: Semiconductor Device Physics | MOS capacitor and threshold voltage derivation
type: slides
course_id: SEMI-DEVPHY
semester: 114-1
lang: zh-Hant
license_id: CC-BY-4.0
access: public
provenance: synthetic_demo
representation: full_text
external_ai_ok: true
ingest_allowed: true
concept_ids: [K-MOSCAP, K-VT, K-FERMI, K-BODY]
authoring_note: Synthetic slides written by the author; technical review on <date>
---
<!-- slide: 1 | title: 課程目標 -->
...
<!-- slide: 9 | title: 臨界電壓推導 -->
當表面電位達到 $\psi_s = 2\phi_F$ 時，反轉層形成……
$$V_T = V_{FB} + 2\phi_F + \frac{\sqrt{2\varepsilon_s q N_A (2\phi_F)}}{C_{ox}}$$
<!-- figure: MOS 能帶圖（強反轉）｜Band diagram of the MOS structure at strong inversion -->
```

### `chunks.json` (generated)
| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | `R01-s09-c1` |
| `resource_id` | string | |
| `unit` | `slide` \| `page` \| `section` | |
| `number` | int | The slide or page number shown in citations |
| `section_title` | string | |
| `text` | string | Plain text with LaTeX kept between `$…$` |
| `math_tokens` | string[] | Normalized (`v_t`, `phi_f`) |
| `figure_captions` | string[] | |
| `lang` | lang | |
| `concept_ids` | string[] | With status: `curated` / `ai_suggested` / `contributor_confirmed` |
| `access` | access | Copied from the resource; used for partitioning |
| `char_start`, `char_end` | int | Offsets in the page or slide text, for highlighting |
| `hash` | string | SHA-256 of normalized text (exact duplicates) |

### Vector files (generated)
- `vectors.<scope>.bin`: int8 vectors, 384 per chunk, in the same order as the chunk ids. There is one file per access scope (`public`, `dyu_internal`, and one per restricted course), so a persona's index never contains scopes it lacks.
- `vectors.meta.json`: `{model: "Xenova/multilingual-e5-small", dtype: "q8", dims: 384, prefix: "passage: ", pooling: "mean", normalized: true, quantization: "int8-per-vector-scale", scales: [...], chunk_ids: [...], built_at, content_hash}`. The app refuses to run dense search if the model or dtype at runtime differs from the manifest.

### `licenses.json`
| Field | Example |
| --- | --- |
| `id` | `CC-BY-4.0`, `CC-BY-NC-4.0`, `CC-BY-SA-4.0`, `CC-BY-NC-SA-4.0`, `DYU-INTERNAL`, `ALL-RIGHTS-RESERVED`, `LINK-ONLY` |
| `name_zh`, `name_en`, `url` | |
| `commercial_ok`, `derivatives_ok`, `share_alike` | booleans |
| `attribution_template` | e.g. `"{title}" by {author}, {source_url}, licensed under {license_name}` |
| `default_external_ai_ok` | `CC-BY` and `CC-BY-SA`: true; NC licenses: false; others: false |

---

## 5. People and runtime entities

### `personas.json` (fictional; no real student data)
| Field | Example |
| --- | --- |
| `id` | `P-LIN` |
| `display_name` | `林同學 (fictional)` |
| `roles` | `["student"]` |
| `unit_id`, `year` | `U-SEMI`, 3 |
| `enrolled_course_ids` | `[]` (used for `course_restricted` checks) |
| `ui_lang` | `zh-TW` |

No student IDs, emails, grades or other personal records are stored, even for fictional personas.

### Submission (IndexedDB, runtime)
| Field | Notes |
| --- | --- |
| `id`, `contributor_id`, `created_at`, `status` | |
| `file_name`, `file_hash`, `page_count` | The original file stays in browser storage only |
| `extracted_pages` | `[{number, text}]` |
| `ai_suggestions` | `{concepts:[{id, confidence, basis}], course:{id, confidence}, type, lang}`, where `basis` is `alias` or `semantic` |
| `confirmed_metadata` | Fields the contributor confirmed or edited (each with `field_status`) |
| `license_id`, `access` | **Chosen by the contributor.** Never pre-filled by AI. |
| `attestations` | `{original_work:true, no_exam_content:true, no_personal_data:true, agreed_policy_version:"demo-1"}` |
| `duplicate_candidates` | `[{chunk_id, similarity}]` |
| `flags` | e.g. `["exam_keywords"]`: raised by rules, resolved by the reviewer |
| `review` | `{reviewer_id, decision, reason, checklist:{...}, decided_at}` |

### Collection (localStorage, runtime)
`{id, owner_id, name, due_date?, checklist:[{text, done}], items:[{resource_id, chunk_id?, note?, added_at}]}`

### Report (P2, runtime)
`{id, resource_id, reporter_id, reason: copyright|privacy|integrity|error|other, details, status: open|hidden|resolved|rejected, created_at}`

---

## 6. Validation rules (`scripts/validate.ts`, CI blocking)

1. Every resource has `license_id`, `provenance`, `representation`, `access`, `external_ai_ok` and `ingest_allowed`.
2. `ingest_allowed: false` ⇒ `representation ∈ {metadata_only, link_only}` and **no chunks or vectors exist**.
3. `provenance ∈ {synthetic_demo, simulated_integration}` ⇒ `synthetic_banner: true` and `instructor_display` is a placeholder from an allow-list.
4. NC licenses ⇒ `external_ai_ok: false`.
5. `course_restricted` ⇒ `access_course_id` is set, and its chunks are written only to that course's partition.
6. In content files shipped with the build, only `synthetic_demo` or `simulated_integration` items may be `course_restricted` or `dyu_internal`, because static files cannot truly protect anything. Contributions made during a demo stay in browser storage and are not affected.
7. Every `course_id` exists and has `source_url`. Every `curriculum_sequence` relation has a `source_url`.
8. Every `ai_inferred` edge has a `score` produced by `relate.ts` (checked against the script output hash).
9. Every chunk `number` is within the resource's page or slide count.
10. No field matches personal-data patterns (student ID formats, emails, phone numbers), with no exceptions (the student ID appears only on the registration form and slide 1, never in the repository).

---

## 7. Field-level status rules for AI-touched metadata

| Field | May AI suggest? | Who confirms | Shown as |
| --- | --- | --- | --- |
| Concepts | Yes | Contributor, then reviewer | "AI-suggested" chip until confirmed |
| Course, semester | Yes (course) / No (semester) | Contributor | |
| Resource type, language | Yes | Contributor | |
| Title | Suggests from the first heading | Contributor | |
| License, access, authorship, originality, exam status | **No** | Contributor (attestation), reviewer (check) | Never shown as AI output |

---

## 8. Indexes built at runtime (prototype)

| Index | Structure |
| --- | --- |
| BM25 | Postings map token → [(chunk index, term frequency)], document lengths, average length; built per access scope at load |
| Dense | Float32 copy of the permitted int8 partitions (≈ 0.6 MB for 400 chunks) |
| Alias trie | All concept aliases and symbols → concept id (longest match) |
| Atlas adjacency | Maps for prerequisite, part-of and related edges, course → concepts, concept → courses |
| Facets | Counts per facet value, computed over the permitted candidate set |

---

## 9. Future production schema (PostgreSQL sketch)

```sql
-- core catalog
CREATE TABLE units (id text PRIMARY KEY, college_id text, name_zh text NOT NULL, name_en text,
  unit_type text NOT NULL, source_url text NOT NULL, verified_at date NOT NULL);
CREATE TABLE courses (id text PRIMARY KEY, unit_id text REFERENCES units, name_zh text NOT NULL,
  name_en text, year_level int, required text, curriculum_source text NOT NULL, source_url text NOT NULL);
CREATE TABLE concepts (id text PRIMARY KEY, label_zh text, label_en text, aliases jsonb,
  definition jsonb, level text);
CREATE TABLE concept_edges (id bigserial PRIMARY KEY, src text REFERENCES concepts, dst text REFERENCES concepts,
  type text NOT NULL, provenance text NOT NULL, score real, status text NOT NULL, reviewed_by text, reviewed_at timestamptz);

-- resources and passages
CREATE TABLE resources (id text PRIMARY KEY, course_offering_id text, type text NOT NULL, lang text,
  license_id text NOT NULL, access text NOT NULL, access_course_id text, provenance text NOT NULL,
  external_ai_ok boolean NOT NULL, owner_id text NOT NULL, status text NOT NULL, metadata jsonb, field_status jsonb);
CREATE TABLE chunks (id text PRIMARY KEY, resource_id text REFERENCES resources ON DELETE CASCADE,
  unit text, number int, text text NOT NULL, tsv tsvector, embedding vector(384), concept_ids text[]);
-- access control enforced in the database, before ranking
ALTER TABLE chunks ENABLE ROW LEVEL SECURITY;
-- policy: a chunk is visible if its resource's access scope is in the session's scopes
```

**Production notes:**
- **Chinese full-text:** PostgreSQL's built-in parsers do not segment Chinese. Evaluate PGroonga, pg_bigm or an external engine (e.g. OpenSearch with a CJK analyzer). Keep vector search for semantics.
- **Security:** row-level security plus a service-layer check means restricted text never reaches the ranker, the snippet builder or the LLM gateway for users without scope.
- **Audit:** an `audit_events` table records review decisions, takedowns, access changes and external-AI calls (resource ids only, no text).
