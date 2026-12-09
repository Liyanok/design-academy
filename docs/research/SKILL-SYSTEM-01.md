# SKILL-SYSTEM-01 — cross-skill documentary audit
2026-12-09 | Workstream 01 | Stage 18.1 | v0.1 | in_review
Self-review of authoring system, not independent human validation. Align with [QA-R03](../qa/review-reports/QA-R03.md), [QA register](../qa/findings-register.md), [DA-006](../standards/quality-checklist.md). No competing QA register or closure. Review [manifest](../../skills/README.md), [coordination proposal](../../skills/coordination-contract.md), [retrieval contract](../../knowledge/index/README.md), current decisions/AGENTS and QA/methodology.

## Executed checks and snapshot
Read seven SKILL.md, seven supporting references (selected relevant lines inspected), seven Eval catalogs and current governing documents. Across three batches, exact file content read and compared to current untruncated repo tree. Original skill snapshot cf4423ea357f5a3974d5faf62fee18c76bb7bae4; no stale blobs during respective read checks. Initial combined call exceeded tool-call cap; split into batches and completed checks. This is not atomic snapshot of all branches. 
| Artifact group | Files | Relative link occurrences | Missing targets |
|---|---:|---:|---:|
| SKILL.md | 7 | 147 | 0 |
| Supporting reference | 7 | 52 | 0 |
| Eval catalog | 7 | 18 | 0 |
| Total before scoped patch | 21 | 217 | 0 |
140/147 SKILL.md links outside own package (7 local reference links), including 15 links between Skills. 15 directed inter-skill edges form a DAG by inspection (PA → LCD → CUR → DCR → UIDS → UXP → KEM is a valid topological order, not prescribed execution order). No direct cross-skill link cycle; conceptual role overlap still possible. 8,213 whitespace-delimited words across seven instructions (958–1,278 each); no token/load measurement. 
| Skill | SKILL.md blob | Words | Cases |
|---|---|---:|---:|
| KEM | 2026f2359f0050aded6840b3fae88438a428c40d | 958 | 10 |
| UXP | 188da78ed3c0a135c004dccc1243e995d081b46f | 1135 | 12 |
| UIDS | bfc70bf9203c52a9cb82c82bcf493186fa955085 | 1202 | 14 |
| DCR | baf6bef0d36617aafe4ecc1288fc4fe96d16bbb9 | 1251 | 14 |
| CUR | c624a5dd1dca3a4c11b933a7b0a904dbdaa765f9 | 1186 | 14 |
| LCD | a227c196ba9d162b92b0c525ea27a6094672e99d | 1278 | 15 |
| PA | 0af9bab13e7d1baf5670bab41c917e896274b30c | 1203 | 16 |
95 distinct case IDs; all not_run; 15 normal, 35 edge, 8 missing_context, 7 RTL, 7 adversarial, 19 regression, 4 cross_skill. Catalogs use all-critical criteria under template; optional 80% noncritical threshold is not used and is not learner grading. Cases are candidate specifications, not executable fixtures or results. All seven include normal/edge/missing_context/RTL. Four cross_skill-labelled cases do not alone establish routing quality.

## Findings and dispositions
Local audit labels below are not QA IDs; severity and closure subject to 10. 
| Finding | Evidence and impact | Disposition |
|---|---|---|
| S18-01 external package paths (QA-0010) | 140/147 links outside skill package; no runtime or external dependency access tested | Open; 18.3 choose target runtime with 09, validate pinned repo/package, missing-access behavior; no duplicate KB |
| S18-02 overlapping lead roles (QA-0012) | DCR reviews learner feedback and existing artifact; PA authors formative feedback; UXP/UIDS both mention design/prototype; KEM/UXP research | Proposed lead-by-deliverable and phase/handoff rules; test held-out mixed requests in 18.5 |
| S18-03 broad context load | Each SKILL.md enumerates project docs and KB; retrieval contract requires targeted relevant reading; no measured runtime behavior | Proposed bounded retrieval, stopping and no recursive reload in shared contract; test accuracy/latency/token use; do not shorten away safety checks |
| S18-04 stale fixture | EV-UIDS-12 previously says academy library not approved; TECH-06 owner approval is now explicit | Patched actual fixture and expected outcome, stable ID, prior blob 775fb5b8711adfab655e4bb7e4e405dc3ef1e19d → 172a14fb82073fdb27f2c27aacddf1878fc1fe37, count 14 unchanged, still not_run. Current Ant instruction vs site shadcn/ui/Base UI clarified. Historical synthetic context was ambiguous, not runtime failure |
| S18-05 inconsistent shared fallback specificity (QA-0010) | Skills generally state unavailable-tool limits; repo dependencies not all explicitly covered | Proposed common no-repo fallback: supplied excerpts/provisional general help, block only affected approved action, no fake project facts |
| S18-06 readiness vs actual behavior (QA-0011/0012) | 95 draft cases; some require actual Figma/browser/source/mentor fixtures; no test outputs | Freeze actual fixtures, record conditions; test matched baseline and selected 4-way comparisons, held-out cross-skill tasks, human review; unavailable = blocked/not_run |
| S18-07 knowledge metadata risks (QA-0008/0009) | prior verified index counts and QA-R03, not re-audited original 300 CL here | 18.2 inspect original rows and exact aliases/locators, preserve raw/provenance, no promotion |
| S18-08 policy consistency | inspected approvals/ownership, CF/K/S/L, 0–3 proposed anchors, G0, 300 min, independent keys and QA severity; no material contradiction identified in reviewed clauses | retain safeguards; not a semantic guarantee for every link or claim; current owner decisions override stale examples |

## Changes
Created [coordination contract](../../skills/coordination-contract.md) (in_review) and linked it from manifest, patched only EV-UIDS-12. Seven v0.1.0 SKILL.md and references remain unchanged; contract not integrated into runtime or individually loaded. Proposal to consolidate repeated shared rules only after runtime evidence; retain local guardrails for missing-context cases. No new approved scope, score, source/rights, paid dependency, installation, release, QA closure or changes to curriculum/product. 
Next stage 18.2: original evidence/locator review and index interpretation (QA-0008/0009). Follow actual pilot P01 scoped independently; full corpus clearance and installed Skills are not prerequisites for standalone pilot. Stage 18.3 runtime/fixtures/protocol; 18.4/5 actual supported evaluation; 18.6 revisions/retests; 19 approval and packaging. Gate C not passed. No measured performance or human review.
