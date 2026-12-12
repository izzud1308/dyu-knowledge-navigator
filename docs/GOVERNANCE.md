# Copyright, Permission and Governance Framework

Status: Phase 3, updated in Phase 4 · Date: 2026-12-11
**Not legal advice.** This framework is a design proposal from an individual student participant. A production service at DYU would need review by DYU's legal advisers, Academic Affairs, the Library and the Computer Center.

---

## 1. Principles

1. **Opt-in, never scraped.** Material enters Navigator only when its rights holder (or an open license) allows it.
2. **Humans decide rights.**
   - AI may suggest topics and courses. It never decides authorship, ownership, license, access level or whether something is an exam.
   - Copyright and ownership are not determined by AI.
3. **Permissions before relevance.** Access rules are applied before any ranking, snippet or AI step, so restricted text cannot leak through any of them.
4. **Show provenance.** Every item shows where it came from, its license and whether it is real, open, original or synthetic.
5. **Minimize data.** Collect only what the service needs. The prototype stores nothing about real people.
6. **Easy to remove.** Any item can be reported and hidden quickly, and contributors can withdraw their own work.

---

## 2. Who owns what (Taiwan context)

| Material | Likely rights position | What Navigator requires |
| --- | --- | --- |
| Lecturer slides and handouts | Under Taiwan's Copyright Act (Art. 11), a work made by an employee within the scope of employment is authored by the employee. Economic rights go to the employer unless a contract says otherwise, and moral rights stay with the author. DYU's own policies or contracts may change this. **Ownership of lecture materials is therefore uncertain.** | Publishing needs both the **lecturer's explicit opt-in** per resource or course, and a **DYU policy** confirming the university allows it. The lecturer chooses the access level. |
| Third-party content inside lecture slides (figures, textbook pages) | Often used in class under limited teaching exceptions or licenses that may not cover wider sharing | The lecturer confirms that third-party content is removed, licensed or covered for wider sharing. The reviewer checklist asks about it. |
| Student notes | The student is the author of their own expression. Notes that copy substantial parts of slides, textbooks or exams may infringe others' rights. | Originality attestation, the student's own license choice, and a reviewer check |
| Exams and answer keys | The lecturer or DYU controls them. Sharing raises academic-integrity issues. | **Only lecturer-released** exam material, with the access level the lecturer sets. Students cannot upload exam papers or graded work. |
| Open educational resources | Governed by each license and by the provider's terms | Follow the license, plus any extra terms. OpenStax forbids ingestion into AI offerings without permission, so its books are **link-only**. |
| Commercial textbooks | All rights reserved | Bibliographic records with library links only |
| Course names, structures, public syllabi | Public information published by DYU | Used with source and date |

---

## 3. Contributor terms (student contributions)

**Attestations** (all required at submission; shown in zh-TW and en):
1. 這是我自己撰寫的原創內容，未大量複製投影片、教科書或考題。
   This is my own original work. It does not copy substantial parts of slides, textbooks or exam papers.
2. 內容不含考試試題、作業解答或他人個人資料。
   It contains no exam questions, graded assignment solutions or other people's personal data.
3. 我了解審核人員可能修正描述資料或退回投稿，且被檢舉的內容可能先行下架。
   I understand that reviewers may correct metadata or reject the submission, and that reported content may be hidden while it is reviewed.

**License choices.** The student chooses; nothing is pre-selected by AI.

| Option | Meaning | External AI processing |
| --- | --- | --- |
| CC BY 4.0 | Anyone may reuse with credit | Allowed |
| CC BY-NC 4.0 | Reuse with credit, non-commercial only | Not sent to external AI |
| DYU internal | Visible to signed-in DYU users only; all rights reserved | Not sent to external AI |
| Private | Only the contributor sees it; not indexed for others | Not applicable |

**Attribution:**
- Contributors choose a display name: a real name or a pseudonym.
- Student IDs are never shown.

**Withdrawal:**
- A contributor can withdraw at any time, and the item leaves the index at once.
- Creative Commons licenses cannot be revoked for copies others have already made. The license step explains this in plain words before submission.

---

## 4. Academic integrity

- **No exam papers or graded work** from students. Rules flag uploads containing words such as 期中考, 期末考, 考題, 解答, "answer key" or "exam". The reviewer decides; a flag never auto-rejects.
- **Lecturer-released exam material** is allowed only at the access level the lecturer sets, e.g. a review guide released to enrolled students.
- **No answer generation for assessments.**
  - Source excerpts quote retrieved passages only. The competition build generates no text (D-55).
  - Practice sets show the answers their authors included. Navigator does not produce new solutions.
- **Citation by default.** Every result and answer carries a copyable citation, which encourages proper referencing.

---

## 5. Access control: enforced before retrieval and generation

### Access levels
| Level | Who can see text | Who sees that it exists |
| --- | --- | --- |
| `public` | Everyone, including guests | Everyone |
| `dyu_internal` | Signed-in DYU users | Signed-in DYU users |
| `course_restricted` | Users enrolled in `access_course_id`, and the owner | Signed-in DYU users see a **metadata stub** (title, course, type, owner role) without any text. Guests see nothing. |
| `private` | The owner, and reviewers while it is pending | No one else |

### Enforcement pipeline
```mermaid
flowchart LR
  P[Persona or session scopes] --> S[Scope resolver]
  S --> C[Candidate set = chunks in permitted partitions only]
  C --> R[Ranking: BM25 + dense + fusion]
  R --> SN[Snippet builder: text only from permitted chunks]
  R --> ST[Stub builder: metadata only, no text]
  SN --> UI[Results UI]
  ST --> UI
  R --> PB[Prompt builder: permitted chunks with external_ai_ok only]
  PB --> G[LLM: later, not in the competition build] --> CG[Citation guard: cites must be provided ids]
  CG --> UI
```

Restricted text is never scored, excerpted, sent in a prompt or citable. Each layer re-checks the scope (defense in depth):
1. **Partitioned index.**
   - Chunks and vectors are stored per access scope (DATA_SCHEMA.md §4).
   - A persona's index is built only from partitions it may read.
   - Unpermitted text is therefore not in the candidate set at all.
2. **Snippet builder.** Takes text only from chunks that passed the scope check. Stubs are built from a separate metadata list that contains no text fields.
3. **Prompt builder.** Accepts only chunk ids that are (a) permitted and (b) from resources with `external_ai_ok: true`. Anything else is dropped before the request is built.
4. **Citation guard.** Rejects any cited id that was not in the prompt, so a model cannot cite a restricted document even if it guesses an id.
5. **Facet counts.** Computed only over the permitted candidate set, so counts cannot reveal restricted items.

### Demonstration versus production
| Topic | Prototype (static site) | Production requirement |
| --- | --- | --- |
| Identity | Persona switcher (simulated) | DYU single sign-on; roles from authoritative systems |
| Where enforcement runs | In the browser. **Not a security boundary**: static files are downloadable. Therefore only synthetic content is marked restricted (DATA_SCHEMA.md rule 6), and restricted partitions load only for the permitted persona. | Server-side, before retrieval (row-level security plus service checks). Restricted text never reaches an unauthorized client. |
| Enrollment data | Persona `enrolled_course_ids` | Course-enrollment feed, with DYU approval |
| Audit | None | Audit log of access changes, reviews, takedowns and external-AI calls (ids only) |
| Caching | Per persona in memory | Cache keys include the permission scope |
| Testing | Automated leak test on every build (EVALUATION_PLAN.md §5) | Same, plus security review and penetration testing |

---

## 6. External AI processing

- **Default: no external AI.**
  - Retrieval, embeddings and extractive answers run locally in the browser.
  - Queries never leave the device.
- **Optional LLM mode (deferred: not in the competition build, D-55):**
  - Off by default, and labeled when on.
  - Sends at most six passages, only from resources with `external_ai_ok: true`.
- **What `external_ai_ok` allows:**
  - Author-owned synthetic or original content under CC BY.
  - CC BY-SA open excerpts (e.g. Wikipedia).
  - **Never** NC-licensed material, DYU-internal or restricted material, or OpenStax content (which is not ingested at all).
- **Provider terms matter:**
  - On Google's *unpaid* Gemini API tier, Google uses submitted content and responses to improve its products.
  - Google's API terms also set an 18+ age requirement.
  - So the free tier is acceptable **only** for the synthetic or open demo passages above, operated by the (adult) participant. It is not acceptable for real student or lecturer content.
  - A local model (e.g. through Ollama) keeps data on the laptop.
- **Production:** a campus-hosted model, or a contract that forbids training on DYU data and sets data residency and retention. Decided by DYU IT and Legal.
- **Keys:**
  - Kept in `.env.local` and read by a local proxy.
  - Never in the client bundle, the repository or the submission ZIP.

---

## 7. Review, verification and AI-generated metadata

**Reviewer checklist** (shown in the Review screen; all items must be answered):
1. Originality: does it appear to be the contributor's own work? Look at the duplicate panel, and at long passages matching slides or textbooks.
2. No exam questions, answer keys or graded solutions.
3. No personal data (names, IDs, photos of people, contact details).
4. Third-party images or quotes are either absent or properly licensed and attributed.
5. Metadata is correct: course, semester, type, language and concepts. AI suggestions must be explicitly accepted or corrected.
6. The license and access level are consistent with the content, e.g. not "CC BY" for something that copies lecture slides.

**Field status:**
- AI-suggested fields keep the label `ai_suggested` until a human confirms them.
- The UI never shows AI output as "verified".
- AI-inferred concept relationships stay dashed and labeled until accepted.

**Decisions are recorded:** reviewer, decision, reason and time (prototype: in browser storage).

---

## 8. Reporting and takedown

**Process (P2 in the prototype; required in production):**
1. Anyone signed in can report an item. Reasons: copyright, privacy, academic integrity, incorrect content, or other.
2. **Copyright and privacy reports hide the item at once**, pending review. The contributor is notified.
3. The contributor may respond (counter-notice), e.g. by explaining that the work is original.
4. A reviewer or DYU's designated office decides: restore, edit, or remove.
5. Repeat infringers lose contribution rights.

**Legal alignment (to be confirmed by DYU's advisers):** Taiwan's Copyright Act Chapter VI-1 (added 2009) provides a safe harbor for internet service providers based on notice-and-takedown and counter-notice. Its general conditions include:
- Telling users about the copyright policy.
- A policy for terminating repeat infringers.

It also makes false notices actionable (Art. 90-11). A DYU-operated service should align its process and terms with these provisions.

**Lecturer withdrawal:** a lecturer can unpublish any of their resources instantly.

---

## 9. Privacy and data minimization

| Data | Prototype | Production |
| --- | --- | --- |
| Identity | Fictional personas only | SSO identity; display name or pseudonym; no student ID shown |
| Search queries | Stay in the browser; history in localStorage; user can clear | Aggregated, de-identified logs with a short retention period; no per-student profiling without consent |
| Uploads | Browser storage only; removed by the demo reset | Stored with access control; deleted on withdrawal per a retention policy |
| Analytics | None | Opt-in or aggregate only, after a privacy review under Taiwan's Personal Data Protection Act |
| External AI | Only labeled demo passages | Contracted or campus-hosted only |

---

## 10. Labels and notices (UI text)

The full zh-TW and English string table is `docs/design/UI_COPY.md`. These are the governance-critical notices, as designed in Phase 4:

| Where | 中文 | English |
| --- | --- | --- |
| Synthetic item banner | 合成示範內容，非官方課程教材。 | Synthetic demo content. Not official course material. |
| Provenance badges | 官方公開資料／開放授權／作者原創／合成示範／模擬串接 | Official public data / Open licensed / Original demo / Synthetic demo / Simulated integration |
| Simulated integration (tooltip) | 模擬串接：示範授課教師在教學平台分享教材的流程。 | Simulated integration: shows how a lecturer could share material from the LMS. |
| AI-suggested field (dashed pencil style until a person confirms it) | AI 建議 {score} | AI suggestion {score} |
| AI-inferred relation | AI 推論，待確認 | AI-inferred, unconfirmed |
| Source excerpts note | 擷取自 {n} 份來源的原文，非 AI 生成 | Quoted from {n} sources, not AI-generated |
| Restricted stub | 僅限「{course}」修課學生閱讀（示範）。內容不會出現在摘錄或來源摘錄中。 | Only students enrolled in {course} can read this (demo). Its content never appears in excerpts or source excerpts. |
| License step | 這一步只由你決定：沒有預設選項，AI 也不會建議授權。 | Only you decide this step. Nothing is preselected, and AI does not suggest a license. |
| External AI (license step) | 這個示範版本不會把任何內容送到外部 AI。若未來啟用，非商業授權（NC）與校內內容也不會送出。 | This demo sends nothing to outside AI services. If that is ever enabled, NC-licensed and DYU-only content will still not be sent. |
| LLM answer (later, F-14) | 由 AI 依據以上來源整理，請點引用核對 | AI explanation based only on these sources. Check the citations. |

---

## 11. Production governance roles (proposal)

| Role | Responsibility |
| --- | --- |
| Academic Affairs (教務處) | Policy on lecture materials; lecturer opt-in process; integrity rules |
| Library (圖書館) | Review queue, metadata quality, OER and license expertise, takedown handling |
| Computer Center | SSO, hosting, security, data retention, AI provider contracts |
| Legal adviser | Contributor terms, takedown procedure, ISP safe-harbor alignment |
| Student representatives | Contributor terms, privacy expectations, feedback |

These roles are proposals for discussion. Phase 1 did not confirm which DYU office would own such a service.
