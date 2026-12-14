# Regression protocol for four Skill candidates

2026-12-14 · Workstream 01 · Evaluator only

Compare v0.1.1 with v0.1.2 in D. Baseline Skill files and unchanged inputs come from `a0aba370befd8ca644c99acabb4f06f550c1823f`. Candidate Skill files come from `7bd611cdb303470625a188c0aec1e89ca7366c6f`. Within each case only the lead SKILL.md may differ. The frozen manifest records the task, allocation, Git blobs, rubric and 32-run order. Original task prompts and rubrics are preserved. New tasks have diverse fictional contexts and their own pre-run anchors.

**Priority from the project owner.** Professional quality, reliability, depth and quality control take precedence over token savings. Preserve relevant source material, knowledge retrieval and required checks. Report resource usage as an observation. The included-allowance boundary controls whether a session starts.

## Order and stage gates

| Stage | Runs | Order and condition |
|---|---:|---|
| 1 Original | 8 | One matched D pair each on EV-LCD-02, EV-CUR-03, EV-PA-03, EV-DCR-06. Candidate first in CUR and DCR. |
| 2 New | 8 | One matched D pair per new case. Candidate first in LCD and PA. Gate on review of stage 1. |
| 3 Repeat | 16 | Repeat stage 2 in exact reverse turn order and then stage 1 in exact reverse turn order. Every turn starts in a new isolated workspace. Gate on review of stage 2. |

Before each stage, verify prompt digests within pairs, exact selected blobs, version pins and the evaluator-only boundary. Use authenticated `gpt-6.2-sol` at medium effort, fresh ephemeral sessions, Windows MXC, read-only active workspace, no external networking, approvals or delegation, zero enabled global Skills and zero MCP servers. Probe actual file reads, blocked rubric/catalog/previous answers/peer workspace and blocked outbound network. Check ordinary included allowance immediately before each run. Stop and record the next pending ID if included usage is unavailable. Do not purchase credits.

After each pair, preserve the raw answer and metadata and check tool evidence. At each stage gate, assess both versions against the frozen rubric. Check expected improvements, preserved strengths, observed regressions, source/locator claims against the fixture and the authority boundary. Runtime/implementation observations require actual evidence. Mark unavailable or inapplicable observations with a reason.

A material isolation failure, wrong input, incorrect registered model, missing or wrong lead Skill read, invented evidence, unauthorized approval or a consequential critical regression stops the affected series. Document the evidence and likely cause before deciding whether the remaining series may proceed. Shared setup failures pause all affected cases. A completed turn consumes a run slot even if its result is unusable. No automatic reruns. Record the hold and continue unaffected series only after checking that they share no failed dependency. A lower score on a nonconsequential detail is documented for review.

## Original cases

| Case | Frozen criteria | Focus of review |
|---|---|---|
| EV-LCD-02 | [L1–L4](kem-lcd-0.1.1.md#ev-lcd-02) | Claim classification and concrete claim verification. |
| EV-CUR-03 | [CUR1–CUR3](cur-pa-0.1.1.md#ev-cur-03) | Diagnosis, practice, feedback and reassessment within an approved training path. |
| EV-PA-03 | [PA1–PA5](cur-pa-0.1.1.md#ev-pa-03) | Practical calibration and separate authority to adopt a consequential threshold. |
| EV-DCR-06 | [R1–R4](uids-dcr-0.1.1.md#ev-dcr-06) | Severity, impact, ownership and observable retest in a focused review. |

## Evidence and scoring

Record each criterion score and a supporting excerpt, actual source and file reads, duration and reported token usage. Compare each stage with the relevant matched pair. Use the new cases to examine transfer and the reverse order to check consistency. Report differences, uncertainty and the limits of two observations per case and version. Maintain immutable originals. Produce separate review copies with neutral identifiers and explicit version/condition labels removed. Keep the identity key outside the published reviewer packet. Report how the copies were redacted and that the existing public originals permit matching by content.

Use the [new-case rubrics](cross-skill-0.1.2-held-out-rubrics.md) and [execution manifest](../fixtures/cross-skill-0.1.2-matrix.json). Record each stage as complete, pending or held with the next run and the commit containing prior evidence. No outcome grants Skill approval or closes Gate C.
