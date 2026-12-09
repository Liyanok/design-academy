# RB-QA-01 — Source registry QA
2026-12-09 | Workstream 03 | v0.1 | revision_required for release; structural checks passed
Input: registry v0.18, commit 526da83f401cce470ff9fba74c55d55bae79bb04. Output v0.19. Scope canonical R records, cluster coverage, previously mapped aliases, metadata, status consistency, generated index; no new sources or claims.
## Findings and remediation
| Check | Before | After / outcome |
|---|---|---|
| Unique R IDs | 293/293 | 293/293; IDs, URLs and cluster links unchanged |
| Normalized URL / title duplicates | 0 / 0 | 0 / 0; exact normalized comparison only, not DOI identity or study overlap audit |
| Cluster coverage and inverse links | 97/97 | 97/97; every mapped source exists and matches both directions |
| Aliases | 44 previously reconciled | 44 all R targets exist; newer aliases not audited |
| Status enum | 39 section_reviewed outside DA-006 | converted to screened, original review_depth preserved and prior status noted |
| Full-text depth | 2 objective/index entries overstate extent | R172/R173 conservatively downgraded to screened |
| Missing metadata | 102 records | explicit unknown/not_assessed fields; missing approval -> draft; dates assigned as maintenance targets only |
| Rights | 53 license: not_checked; other rights scope limited | no promotion or clearance; use original summaries/links pending source-specific check |
| Markdown | historical index mixed with current view | regenerated one row per R record; original view accessible through Git history |
| Full YAML parser | not run | blocked: container could not retrieve exact remote file (DNS/network); strict line-level scanner for current source subset used, not a general YAML parser |
| Independent appraisal and all live links | not complete | remain open, prioritized by actual use and pilot |
## Metadata gaps filled
- language: 90 previously missing.
- level: 96 previously missing.
- learner_use: 96 previously missing.
- ai_use: 96 previously missing.
- published: 102 previously missing.
- approval_status: 90 previously missing.
- review_due: 102 previously missing.
Missing language, level, publication and learner role explicitly unknown/not_assessed. Missing approval set draft, not promoted. Missing AI use set metadata_and_link_only_pending_rights. Missing dates scheduled according to broad source class (AI 2027-01-09, technical/standards 2027-03-09, fundamentals 2027-06-09); no review_date modified. Dates are maintenance proposals derived from current snapshot, not proof of currency or access. Existing dates and earlier review notes retained because historical accuracy cannot be inferred.
Legacy section status changed for R002, R034, R035, R036, R038, R048, R056, R057, R058, R061, R062, R063, R067, R068, R069, R070, R071, R072, R073, R084, R086, R087, R088, R089, R093, R096, R097, R098, R114, R115, R163, R164, R165, R166, R167, R168, R170, R171, R174. Index-only full-text status changed for R172, R173. New counts: {"full_text_reviewed":7,"screened":286}; approvals {"in_review":203,"draft":90}. DA-004 map version header aligned to actual v0.2. No claim or KB files edited; no review depth lost.
## Repeatable QA
Strict scanner executed over actual connector-returned R-record lines: expected syntax, no duplicate fields, required metadata presence, source ID/URL identity, enum, forward/reverse coverage, normalized URL/title duplicates, alias targets. No assertion this accepts all valid YAML or proves the entire file parses. [Optional PyYAML validator](../../scripts/validate-source-registry.py) prepared for running on checked-out repo; not executed against repository in this environment. It checks full YAML via SafeLoader rejecting duplicate keys, mapping/alias consistency and fields. No site runtime dependency; no package installation performed.
## Paid-seat owner clarification
Owner authorized existing paid Figma seat for designated learner. Policy and curriculum-detail wording reconciled; Starter examples remain fallbacks, not a constraint. Updated source methodology and RB-FIG-01. Exact entitlement/seat, AI credits, permissions and Dev Mode not verified; no new procurement, no hours or objectives changed.
## Prioritized remaining QA
1. Pilot M01-U02: 01 claim-level HF-02/HF-07/PD-01, 03 source access/rights for exact intended teaching assets, 05/06 content and assessment coordination; P01 release gap not closed by this audit.
2. Validate full YAML in checked-out repo; verify original DOI/publication identity and correction/retraction notices for high-priority evidence. Resolve weak/related sources before making causal claims, particularly translated materials and screenshots. All currently scheduled dates are future relative to 2026-12-09; not evidence of current links.
3. Learner-facing curation: select small set by approved unit and role, verify accessibility, account/entitlement, reading time, exact section and rights. English support based on pilot. No mandatory paid resource beyond owner-authorized existing Figma seat. No complete rights or human appraisal, source approval, live pilot, source replacement or deployment.
