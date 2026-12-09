# Stage 15 — Knowledge foundation cross-domain audit (KB-QA-01)
2026-12-09 | Workstream 01 | v0.1 | in_review | scoped self-review, not independent QA
Snapshot: 0a2ccf48d9660be6e8624e7af67859a76c68cb2d (main branch read via GitHub; recursive tree not truncated). Approved map DA-004/DA-006 unchanged. Scope: inventory, selected cross-domain consistency, pilot wording/source readiness, prioritized fixes. No claim promotion, no release, no completed independent appraisal.

## 1. Recount
Read 31 dedicated KB Markdown files (excluding index/map) plus HF-08–10 inline knowledge in docs/research/RB-HF-03.md. Recounted headings against 91 expected map clusters; read evidence tables in 16 knowledge/evidence files and inline HF-03 / HF-01 audit supplement. LS supplement adds corroboration, not new claim IDs. Domain counts by distinct claim ID, not citations or study count.
| Domain | Expected | Draft represented | Unique CL |
|---|---:|---:|---:|
| HF | 10 | 10 | 34 |
| UR | 11 | 11 | 33 |
| PD | 13 | 13 | 39 |
| UI | 13 | 13 | 44 |
| CX | 12 | 12 | 38 |
| AX | 11 | 11 | 28 |
| CW | 9 | 9 | 25 |
| LS | 12 | 12 | 59 |
| Total | 91 | 91 | 300 |
HF count: 33 primary rows + inline supplemental CL-HF-07-005 (KM-01 audit); CL-HF-07-001 repeated in pilot locator table is not an additional claim. PD: 4 in RB-HF-01 + 17 + 18. LS: 16+13+12+14+4. PD-01 supplement and LS-03 whole-task second entry are deliberate additional material, not additional clusters. All clusters have at least one claim, not all subtopics have evidence. 6 X cross-cutting slices mapped in map/registry separately; do not count them as KB clusters or assume full coverage. First all-at-once read exceeded tool-call limit, then completed split batches against same snapshot; no full YAML parser or exhaustive semantic claim-to-source check.

## 2. Cross-domain consistency and authority
| Theme | Primary owner / sources | Cross-links | Rule for future retrieval |
|---|---|---|---|
| User/context/value | HF-01/02, PD-01, UR-01/03 | LS-01, CX-01 | Goal vs task vs action and problem vs solution; observed facts distinct from fictional assumptions, no rigid process mandate. |
| Evidence and critique | UR-09/10/11, HF-07 | UI-12, CW-09, LS-07/08 | Expert observation ≠ measured user behavior; agreement ≠ validity; no overall UX score or unsupported frequency. |
| Cognitive load and expertise | HF-03/04/08, LS-04/05/06 | CX-03/10, CW-08 | No arbitrary option/font/spacing counts; density/learning support according to actual task and expertise. |
| States and recovery | PD-09, CX-05/06/09/11 | UI-08, HF-09, CW-04/05, AX-05/07 | Separate business, save/sync, permissions, interaction state. No invented success/undo/time or hidden-data disclosure. |
| Accessibility | AX-02–11, R022 normative | UI-02–08, CX-03/10, CW-03 | WCAG level and applicability/exception separate from design-system guidance, actual behavior and legal obligations. |
| Locale and wording | AX-08/09, CW-07 | UI-02/06, CX-03/08 | Logical direction and mixed runs; no universal mirroring, English grammar or Hebrew gender policy. |
| Components and design | UI-07/09/10/11/13 | PD-08/12, AX-05 | Reuse→compose→extend→new (approved order); owner Ant instruction for actual design in owner's Figma context, not universal library choice for academy; paid seat existing, free fallback. |
| Learning/AI | LS-03/05/06/07/08/12 | UR-11, X-03, HF-10 | Supported performance ≠ independent competence, retrieval ≠ transfer; gamification recognition ≠ assessment (D24); no uncontrolled causal claims. |
Reviewed selected overlap against existing KB/evidence and domain audits, not full rereading of all 300 originals. Repeated normative WCAG claims (e.g. CL-UI-03-003 vs CL-AX-03-001) are consistent at criterion level; preserve IDs, prefer AX canonical interpretation with links from UI, avoid treating as independent corroboration. HF-09/CW-05/CX-06 overlap risk-based safeguards; do not silently collapse nuance. HF-07/UR-10 share evaluator evidence; no duplicate study count.

## 3. Findings register (workstream 01 internal IDs; not QA-10 IDs)
| ID | Priority | Observation | Action / owner |
|---|---|---|---|
| KBQ-01 | P1 | HF-08–10 KB and claims inline in research report; HF-07-005 supplemental inline; PD-01 split across product directories; LS-03 two entries. Retrieval by folder alone misses records. | 01 stage 16 explicit per-cluster paths + heading/primary/supplement and claim index; do not move or duplicate content before link test. |
| KBQ-02 | P1 | Repeated concept/standard coverage and mixed claim schemas (combined type/status/confidence vs separate columns, inline supplements). | 01 normalize retrieval metadata, preserve IDs/status and provenance; route normative criteria to AX. No automatic deduplication or claim promotion. |
| KBQ-03 | P1 | 8 newer provisional aliases from CX (6), AX (1), CW (1) pending, plus R080 related-version review; earlier 44 aliases reconciled in sources/alias-reconciliation.md. | 03 targeted matching (DOI/title/URL), keep aliases until mapping confirmed. R029 redirect review. |
| KBQ-04 | P1 | HF-08 map includes Fitts; prior knowledge draft has limited choice/default material and no dedicated Fitts CL. R292/R293 source intake exists, not equivalent to knowledge synthesis. | 01 targeted follow-up before any Fitts teaching/skill instruction; similarly no invented full HF-10, privacy, Hebrew/RTL, complex grids, offline, consent or expert performance coverage. |
| KBQ-05 | P0 for release | Claims remain in_review; not_checked full rights, individual source appraisal, independent human review, and actual Evals. | Only use scoped claims for draft planning with explicit status; block approved publication/adoption when applicable critical check missing. 03 rights/01 exact claim/10 review/owner approval as relevant. |
| KBQ-06 | P0 pilot | Actual three learner lessons and selected glossary reviewed; 03 scoped source rights recommendation exists; exact wording handoff prepared separately. | [KB-01 pilot review](../handoffs/KB-01-pilot-claims.md); 05 wording/reference check, 03 final use scope, human review, then owner decision under P01. P02–P05 separate. |
| KBQ-07 | P1 | Distinguish 91 domain clusters vs 97 total mappings incl. six X; previous UI/LS/etc statuses represent draft coverage only. | 01 retrieval index and status labels; don't present percentage as validation. |
| KBQ-08 | P1/P2 | English/Hebrew scope, empirical transfer, current versions, source rights and advanced subtopic gaps in all prior domain reports still open; some sources inaccessible/abstract only. | Target by actual skill/lesson use instead of requiring full-corpus review before drafting. Maintain prior limitations, no broad status promotion. |

## 4. Gate outcomes
A: pass inventory and scoped locators only; not_checked exhaustive links, errata/retractions, full methods, rights and independent review. B: pass structural coverage and selected consistency; revision_required retrieval organization, partial subtopic coverage and pilot wording notes; not_checked complete semantic validation. C: not_applicable, no authored active Skills or Evals run. D: pass scoped status/ownership; release blocked. Not an independent QA-10 audit; refer to 10 for actual independent review. No change to curriculum, approval status, source registry, website, design or paid dependencies. Next stage 16 retrieval index (primary/supplement, aliases, claim status and scope, cross-cutting routing), then draft seven Skills and Evals; pilot P01 work in parallel, no need to finish all eight KBs for pilot.
