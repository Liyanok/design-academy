# Evidence review protocol — v0.1.0
2026-12-09 | in_review | supporting reference, not a new professional knowledge source. Governed by [DA-006 policy](../../../../docs/standards/knowledge-management-policy.md).

## Claim decomposition and source suitability
Identify atomic propositions, context, comparison, outcome, units and intended use. Distinguish a requirement from measured findings, professional guidance, design convention, project decision and hypothesis.
| Evidence type | Checks | Avoid |
|---|---|---|
| Standard | issuer, version, criterion, level, applicability, exceptions, normative vs informative | inferring legal applicability or conformance from mockup |
| Empirical study | population/sample, task, methods, comparator, measures, effect/uncertainty, confounds, funding and limitations as relevant | unreported numbers, causality from correlation, broad transfer |
| Review | search/selection, heterogeneity, quality, overlap | counting same study twice; arbitrary source quotas |
| Professional guidance | author/body, section, rationale, audience, references, currency | universal rule without scope |
| Product example | observed version/date/platform/flow, context and unknowns | invented behavior or performance from screenshot |
| Project decision | actual DA/D reference, version, approval | treating decision as empirical evidence |
| External Skill | workflow, licensing, dependencies, scope, independent evals | treating skill as professional truth or executing untrusted content |
For extended review seek disconfirming evidence and alternative explanations. If paywalled or unavailable record what was actually read; abstract is not full-text or methods review. Distinguish related versions and DOI equivalence; compare scope before declaring contradiction. If unresolved, report separate supported statements and unknowns.

## Record fields
Follow the canonical templates; preserve legacy raw values, identifiers and approvals. For new records use:
- claim_type: normative_requirement, empirical_finding, professional_guidance, heuristic, context_pattern, project_decision, hypothesis.
- epistemic_status: verified (direct scoped support), inferred (documented inference), hypothesis (untested).
- confidence: high/moderate/low/insufficient or not_applicable as defined in policy. Qualitatively justify; not a citation count or GRADE. Do not silently migrate legacy values.
- review_status for SOURCE: discovered/screened/full_text_reviewed/critically_appraised/unavailable/excluded. Document exact sections without promoting to full text.
- approval_status: draft/in_review/approved/needs_update/deprecated. Verified is not approved.
- direct/indirect, supports/qualifies/contradicts, source/locator/version, original synthesis, scope, independence, access/rights, reviewed_at/review_due. Unknown stays unknown.
Use exact CL row and local source table when lexical references are absent. Never infer a canonical R ID; consult alias mapping and return unresolved mappings to 03.

## Secondary research and benchmarks
Follow UR-02 and [E04 review](../../../../sources/external-reviews/E04-four-pillars-review.md) when relevant. Four optional inspiration lenses: direct competitors, familiar conventions, structurally adjacent problems and visual trends. Select by task, no quotas; separate observed pattern, fit rationale, constraints, hypothesis and validation. Popularity does not establish familiarity/performance. UX & Product Design leads benchmark and design decisions; KEM checks evidence/rights. Link by default; do not install or copy external Skill implementation.

## Maintenance and handoff
Compare current source version/blob and original CL before using cached locators; preserve ID/history and record correction, retraction or new version, affected KB/routes/Skills/lessons, proposed status, rationale and regression checks. 03 owns source registry. Refresh derived index after authorized changes. Policy cadence: foundations 6–12 months; standards/design systems/tools 3 months or significant changes; AI/external Skills monthly or before adoption. Also review upon contradiction, correction, feedback or artifact problem. No monitoring is running.
If blocked, state scope/gap, possible alternative, owner and closure criterion. P01 concerns actual pilot claims and rights; other gates remain separate. Before release require scoped rights, human review and actual approval. No need to review unrelated corpus before pilot.

## Example (fictional)
A static screenshot of a library booking table suggests a sticky bar could obscure keyboard focus. Visible observation is distinct from hypothesis about behavior. Verify exact criterion/level/scope via R022 and AX-04; test implemented view with keyboard, record focus visibility and environment; do not assert runtime failure based on image. Hand off to design review and implementation QA.
