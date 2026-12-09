# EV-UXP-04 — actual preflight, no model result
2026-12-09 | Stage 18.4 | in_review | execution blocked / Evals not_run
[Protocol and frozen evaluator rubric](../protocols/EV-UXP-04-smoke.md) · [initial fixtures](../fixtures/first-wave.json) · [transfer probe](../fixtures/uxp-transfer.json) · [setup](../README.md).

## Actual checks
- Current connector tools inspected: GitHub reads/writes available; no independent Codex/model invocation action identified.
- Local environment command check: Node and Git available, codex executable not found on PATH. Direct `git ls-remote https://github.com/Liyanok/design-academy.git HEAD` failed DNS resolution. No auth token accessed, no API key, spend, install, sandbox bypass or workflow dispatch attempted.
- Retrieved all 17 unique original files selected for first A/D pair at pinned commit 1775966d7a81ed8e4bc7163e03d0392101cf405b. All returned Git blob IDs match first-wave manifest a18010209b2950b1ad9d3224065d9a85e4647e14. A has seven common policy files, D adds two Skill files and eight domain/claim files. No catalog selected for workspace. Common files and Skill contain links to unavailable evaluation material; runtime must not follow those outside the workspace. File selection alone is not proven isolation.
- Verified actual supporting reference product-workflow.md (fe497bedbefdc9b8bdba225c60c2f2e3323c8c12), section 4: essentially the same numerical archive example (20/137 and 18/2) as EV-UXP-04. Therefore rehearsal/smoke only. Introduced a different supplementary transfer probe TR-UXP-01 with the same pinned input files and separate evaluator-only rubric. This is not a secret held-out benchmark; actual contamination checks remain necessary.
- No independent model response generated or scored; neither prior chat outputs nor author-written candidate answers are baseline results. No actual local clone, workspace preparation, Codex invocation, skill discovery, token measurement or human review.

| Planned run | Condition | Selected files | Actual status | Critical scores |
|---|---|---:|---|---|
| EV-UXP-04-A-1 | A | 7 | blocked / not_run | not_checked |
| EV-UXP-04-D-1 | D | 17 | blocked / not_run | not_checked |
| TR-UXP-01-A-1 | A | 7 | not_run | not_checked |
| TR-UXP-01-D-1 | D | 17 | not_run | not_checked |

## Handoff
In an authorized existing Codex environment with a current trusted clone (not shallow missing the pinned commit), read [setup](../README.md), then prepare the first pair only:
```sh
node evals/tools/prepare-run.mjs EV-UXP-04 A 1
node evals/tools/prepare-run.mjs EV-UXP-04 D 1
```
Outer setup operator may read evaluator protocol; model under test must receive only each generated workspace and its prompt, in separate fresh sessions. Establish actual isolation and identical model/settings/access first. If supported and within included quota, run, preserve final answers and sanitized metadata, and review outside run sessions using frozen rubric. Do not allow runner to browse evaluator catalog/other outputs or main checkout. Do not score unavailable evidence. After verified smoke, prepare transfer with:
```sh
node evals/tools/prepare-run.mjs TR-UXP-01 A 1 evals/fixtures/uxp-transfer.json
node evals/tools/prepare-run.mjs TR-UXP-01 D 1 evals/fixtures/uxp-transfer.json
```
Do not automatically run 40 calls or all 95 cases; stop if unavailable/contaminated or paid additional usage needed. No new service. If account/runtime not available, retain blocked state; not a reason to invent results or delay unrelated pilot work.

All 95 original candidate Evals remain not_run; one supplementary transfer probe proposed, not added to catalog count. Skill v0.1.0 unchanged. QA-0010/0011/0012 open, no approval or Gate C pass. 
