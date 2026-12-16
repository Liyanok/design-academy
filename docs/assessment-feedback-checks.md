# Assessment feedback — rule examples and acceptance tests
2026-12-09 | v0.1 | Workstream 06 | design test, not product implementation
[Model](assessment-feedback-model.md) | [Requirements](requirements.md) | [D24 engagement](product-gamification.md)
## Executed internal simulation
A small isolated JavaScript simulation checked authored decision examples for single-select result routing and proposed recognition eligibility. No learner data or real key. No code added to the website. Boolean input "human" stands for a reported actual mentor decision; it does NOT authenticate an identity or claim system verification. The simulation assumed valid authored item metadata and valid artifact evidence references; it does not validate either. It cannot test storage, UI, accessibility, security, AI reliability or pedagogy.
Result: 18/18 synthetic cases matched expected result. This checks consistency of the stated rules only, not independent validation.
| Case | Expected | Simulated | Match |
|---|---|---|---|
| Q01 valid key | correct | correct | pass |
| Q02 valid distractor | incorrect | incorrect | pass |
| Q03 unanswered | blank | blank | pass |
| Q04 invalid option | invalid | invalid | pass |
| Q05 stale version | version_mismatch | version_mismatch | pass |
| Q06 unreviewed item | not_scored | not_scored | pass |
| Q07 private assessment | not_scored | not_scored | pass |
| A01 unapproved recognition | false | false | pass |
| A02 artifact reported | true | true | pass |
| A03 duplicate | false | false | pass |
| A04 revision click without evidence | false | false | pass |
| A05 revision evidence | true | true | pass |
| A06 AI-only target | false | false | pass |
| A07 human target complete | true | true | pass |
| A08 human target missing evidence | false | false | pass |
| A09 critical flag | false | false | pass |
| A10 unsuitable support | false | false | pass |
| A11 calibration pending | false | false | pass |
Result order: nonpublic/unreviewed -> not scored; version mismatch -> no score; blank -> no score; unknown choice -> invalid; valid selection -> compare stable option ID. Recognition: approved rule, no duplicate, artifact evidence required; revision also needs change/reason; target also needs actual human judgment, complete evidence, suitable support, calibrated target, no open critical flag. In production, even eligible recognition must preserve provenance and state, not confer CF. Exact rule catalog unapproved.
## Acceptance examples for 07/09/10 (not run)
| Scenario | Expected behavior / related requirements |
|---|---|
| Blank answer, keyboard-only submit | prompt without wrong score or reveal; focus/readable status; FR27/28, EC08 |
| Valid wrong answer | explanatory feedback after attempt; retry permitted without inflating completion; FR26–28 |
| Open answer with plausible alternative | rubric and human review, no keyword scoring; FR29, EC09 |
| Ambiguous or invalid authored item | remove from scoring, revise and re-review; no misleading grade |
| Required review no record | show requirement and 'טרם תועד', not 'לא נדרש' or 'ממתין'; FR30/37 |
| Learner marks review awaiting | no claimed transmission or SLA; FR30/37 |
| Completed task needs correction | keep separate completion, revision, competency; FR31/32/33/37, EC07 |
| Mentor unavailable | allow unrelated work, no automatic gate, show dependency only when applicable; FR34/35, EC06 |
| Learner reports mentor outcome | label reported source, not authenticated; FR30/33, EC24 |
| AI gives solution on independent assessment | evidence unsuitable for required condition; human reassessment with fresh variant; FR23/33, EC10 |
| AI recommends an ungrounded claim | learner can flag/ignore, no grade; mentor if unresolved; no API required |
| Reopen/retry/import same achievement | idempotent stable rule ID; preserve attempt history as supported; FR26/50, EC28/29 |
| Prior target later needs reassessment | preserve historical recognition, distinguish current evidence; FR33/50 |
| Public source/build inspection | no private assessment item/key or learner data; practice key discoverable, never advertise security; FR25/NFR06, EC27 |
| No valid local state / no completed core denominator | unknown distinguished from zero; no invented competency; FR36/37 |
| Hebrew/RTL, mixed terminology, keyboard/reduced motion | readable result/feedback, no color-only or animation dependency; NFR01/EC31 |
No site exists for these tests yet; all not_run. 10 to review actual authored items, accessibility and product implementation under existing QA gates; 06/mentor calibrate assessment. No new gate, service or scope.


## 2026-12-14 — v0.4 isolated local-target rule check
16/16 synthetic Boolean decision checks passed in an isolated JavaScript simulation: all meet; partial; zero; not assessed; two pairs; provisional; incomplete; critical; uncertain flag; wrong support; no human; calibration pending; baseline; historical version; invalid score; qualitative strength. The simulated inputs are mentor-reported judgments and evidence status, not algorithmic grading. Target candidate requires v0.4 A06, exactly four scores of 2, three complete pairs, complete non-provisional evidence, appropriate S4, actual human review, calibrated rubric and flag resolved/no critical flag; no target on 0/1, not assessed, provisional, incomplete pairs, open/uncertain flag, unsuitable support, missing human/calibration, baseline, historical version or invalid score 3. Qualitative strength changes no eligibility. This is consistency of rules only, not production code, actual scoring, reliability, security, or learner performance. Existing v0.1 results retained. No automatic outcome; mentor final judgment and approval still required.


## 2026-12-14 — r1 derived conclusion reference test
[Executable isolated simulation](assessment-target-rules.mjs), blob 0b62a41dccd849637b3d35611bb7e79e71740679. 34/34 named synthetic cases passed in JavaScript; 810 combinations of final 0–2 scores and valid observation/pair counts checked against eligibility invariant, 0 violations, exactly one eligible combination with otherwise valid conditions. Examples cover repeated issues, incomplete submitted vs interrupted attempt, provisional R04, not assessed, inappropriate/unknown help, open/resolved flag, stale rubric, contradictory counts, malformed inputs, A01 diagnostic, A08 supported revision, missing mentor/calibration. Read back saved script; same function/fixtures executed in isolated runtime, independent Node rerun pending. Output is a proposed conclusion from human-entered evidence status, never semantic grading, authentication, a site status contract, or actual learner performance. [ASSESS-02](handoffs/ASSESS-02-integrated-review.md) requests independent QA and target-device checks. Existing 18/18 and 16/16 test histories retained; no gate passed.

## D27 delta acceptance scenarios — 2026-12-16 (to execute on actual applicable artifact; not_run)
These supplement, do not invalidate or re-run historical synthetic logic tests. [ASSESS-03](handoffs/ASSESS-03-pilot-studio-delta.md) and [feedback model v0.2](assessment-feedback-model.md) govern. No production route, UI, database or grading code changed. Code blob 0b62a41dccd849637b3d35611bb7e79e71740679 read back unchanged; prior rule evidence remains limited to valid synthetic mentor-entered inputs and exact script. Consent, exposure, human provenance, independent device/access and real artifact semantics are outside the simulation.
| Scenario | Expected | Owner / evidence |
|---|---|---|
| Published A03–05 reworded with visible criteria and example after own attempt | same O/R, three distinct pairs including A03 modeled, S2/S3/S4; self-check not grade/target, no submission/lock/time | 05/06 author, 10 independent review exact frozen HTML/PDF-if-used |
| Learner chooses to skip exercise or decline A01/A06/critique | can continue/revisit published material; skipped not completed, absent evidence not failure; no automatic message | 10 actual package and later applicable product behavior; 11 consented measurement |
| Learner has already accessed content / prior exposure not known | no baseline label, no retrospective baseline or invented gain; A06 valid alone only if fresh and S4/human conditions appropriate | 06/11 protocol/record and 10 scope review, human exposure/consent evidence separate |
| A01/A06 variant exposed or disallowed hint given | preserve history, no independent claim; private replacement if needed, verify comparability; no blame | 06 human record, 10 private controls |
| Mentor unavailable, human review not requested, missing evidence | no fake pending status/grade; recommend support, learner free to continue; not assessed/reinforcement distinction | 10 later applicable product/manual workflow |
| Actual reviewed completed insufficient sample vs interrupted sample | as existing derived rule: known shortfall → reinforcement; missing opportunity/conditions → insufficient evidence, not automatic zero. Human judgment/provenance required, don't treat simulated input as authenticated. | 06/10 exact workflow; prior synthetic scope reusable only |
| A07/08 short critique/revision (or no revision shared) | one grounded strength/action, preserve original where consented; if absent record not observed; supported revision ≠ CF3/4 target | 06/11 human sample, no routine submission |
| G2 and G3 in shared end-M05 review; G4 and G5 end-M08 | distinct evidence IDs, earlier meaningful feedback/critical intervention when needed; no new tasks/locking, no CF4 from other review; four windows + G0 informal | 02/04/07/10 exact curriculum/product delta; no new site implementation |
| Recognition or progress from self/AI/closed answer | completion/feedback provenance separate from assessed competence; no badge from unapproved rule; no false automatic grade or navigation lock | 07/09/10 later applicable feature QA |
Private ZIP re-opened in current 06 turn, 6 entries and CRC passed; guide + HTML hashes match previously tested r1. No new browser/AT/device review. Actual learner version 0.3 still has conflicting historical delivery terms; revised artifact acceptance pending. P01–05 remain open, P06 not_run.
