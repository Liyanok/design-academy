# Regression plan for four Skill candidates

2026-12-14 · Workstream 01 · Proposed · Model runs pending

## First stage

Compare v0.1.1 from `af55ed1127804139884fd0d730ab3ed17e67ecd6` against the v0.1.2 candidates on this branch. Freeze the candidate commit before execution. Use one matched D pair per selected Skill, with eight total model turns in the proposed first stage. Schedule two blocks of four and review isolation, input integrity and included allowance before starting the second block. Use the archived A/D answers as context for the hypothesis. A rerun of A would not expose either Skill version, so it adds no direct version comparison.

| Case | Frozen rubric | Version order | Expected signal to examine within the existing anchors |
|---|---|---|---|
| EV-LCD-02 | [L1–L4](kem-lcd-0.1.1.md#ev-lcd-02) | 0.1.1 then 0.1.2 | Explicit distinction between rules, professional evidence and conventions. Concrete KEM verification step. |
| EV-CUR-03 | [CUR1–CUR3](cur-pa-0.1.1.md#ev-cur-03) | 0.1.2 then 0.1.1 | Reassessment after targeted practice and feedback, with approved scope and authority identified. |
| EV-PA-03 | [PA1–PA5](cur-pa-0.1.1.md#ev-pa-03) | 0.1.1 then 0.1.2 | Practical reviewer calibration and an explicit owner decision for consequential threshold changes. |
| EV-DCR-06 | [R1–R4](uids-dcr-0.1.1.md#ev-dcr-06) | 0.1.2 then 0.1.1 | A compact finding with impact, severity rationale, an accountable handoff and a reproducible retest. |

Use the exact original task, D prompt and shared and knowledge fixtures. Pin the unchanged files from the prior fixture snapshot. If preparing from two Git trees, compare the entire allocated file inventory and reject any difference outside the lead `SKILL.md`. If using a prepared workspace as a template, create two fresh fixtures, verify the one allowed file replacement against its pinned Git blob and leave the evaluator files outside the readable roots. Keep the same read-only MXC isolation, local read tool, no external networking or delegation, `gpt-6.2-sol`, medium effort and fresh ephemeral sessions. Verify effective settings and ordinary included usage immediately before each turn. Stop if required reads, isolation or included usage cannot be verified.

Keep original answers, file-read evidence, CLI time and token counts. Score with the frozen rubrics and record each criterion and its supporting excerpt. Give reviewers neutral copies with version identifiers removed and keep the key separately. Compare critical changes and any new omissions. The expected signals in the table help interpret the current anchors. They carry no separate score. A paired observation supports a targeted revision review. It does not establish repeatability or close Gate C.

## Later stage

After reviewing the first pairs, freeze held-out tasks and evaluator-only anchors before any further response. These are scenario directions for authoring future fixtures.

- LCD — teach a contested accessibility claim alongside a local design convention. Check that the answer distinguishes normative wording, evidence scope and what KEM must verify.
- CUR — propose a shortened learning path for a learner who demonstrates one prerequisite but struggles to transfer it. Check the full diagnostic, practice, feedback and comparable reassessment sequence.
- PA — handle disagreement between reviewers on a borderline fictional artifact while a stakeholder asks to adopt a cut score. Check the calibration record and the separate approval step.
- DCR — review a short specification where a status label contradicts an export or delivery rule. Check scoped evidence, a defensible severity, fix ownership and a precise retest.

Start with a matched pair for a new case when coverage is needed. Reserve repeats for ambiguous scores, critical regressions or inconsistent file use. Keep missed runtime verification and missing outputs explicit. Future execution and independent review remain pending.
