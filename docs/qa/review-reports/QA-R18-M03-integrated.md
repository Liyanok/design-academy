# QA-R18 — Independent integrated M03 release-candidate delta

Date: 2027-01-02 · owner: 10 · status: complete_for_scope; no new material technical release blocker found. Not publication authorization.

## Frozen candidate and reused evidence
- [PR #18](https://github.com/Liyanok/design-academy/pull/18), exact head `681e2ec8579d49976a167602e27b08037f358232`; M02 baseline `6c7d2d8539f7e4ef33c08f152c92bcf661385213`. [TECH-M03](../../handoffs/TECH-M03-integrated-site-review.md).
- Original NONPUBLIC RC artifact 18405719076, [author CI 53151844389](https://github.com/Liyanok/design-academy/actions/runs/53151844389), job 164592591146: log verified 143/143 passed. ZIP SHA-256 `b5c91d8f9156df3bf09f65e89f2ee4cc091bf31aabc99e448478a08373d9362f`; manifest SHA-256 `3f5172a8681149f416b567ccb18637a612b360559b3bade1cd0daab7099a67d0`; independently verified exact ZIP and manifest and all 26/26 file SHA/size entries, 78 routes; publicationAuthorized=false.
- Retained author coverage: 24 M03 routes, 12 figures, 12 feedback disclosures, 36 reflows, keyboard/status demo, recovery order, same-width comparison geometry, module isolation, resume switching, reload/undo, corrupt storage handling, dark fixture, no errors. No replay of its 143 tests.
- Retained CONTENT-M03, ASSESS-M03 and QA-R17 pedagogical evidence: 06 F1/F2 pass, practices preserved; 15 QA-0046–0050 verified against U01 `115516a4`, U02 `1b108c97`, U03 `8f3b996c`, U04 `278ce7b6` (37 targeted author checks). No reopened pedagogy, exercises review, sources, calibration or external video playback.

## Independent browser delta
[CI run 53331976170](https://github.com/Liyanok/design-academy/actions/runs/53331976170), job 165164404825, success; QA-only branch `qa/m03-independent-delta-20270102`, workflow commit `af4e97186d41daa3b0e8cc054b7a93f984dc7abf`. Downloaded ORIGINAL RC from author run (not a rebuilt/revised product), verified manifest SHA and 26 files again; actual Chromium browser, local static origin, synthetic learner state. 23 new assertions passed, 0 failed.
| Assertions | Evidence / result |
| --- | --- |
| 6 | QA-0047: same input values and visible matching LTR date/hint; QA-0050: intentionally clipped example vs full wrapped label, code/time/email isolation and separate RTL/LTR panels; both 1440 and 375 px. Corrected label 0 px overflow, erroneous example 154 px; author equal-width geometry retained. |
| 1 | QA-0048: physical arrow positions between failure, retry and loading in RTL. |
| 6 | QA-0049: actual reverse Tab to action/labelled field, visible and unobscured focused action, Space activation, no persisted demo side effect, remount returns initial message. |
| 4 | Practice last checkbox keyboard operation, reset on refresh, completion dialog receives focus, Escape restores invoking focus. |
| 2 | Keyboard M03→M02 previous and browser Back to M03 with heading focus. |
| 3 | Goal edit preserves both old mark keys and M03 resume; M03 completion and undo propagate to a second tab without refresh. |
| 1 | Mobile keyboard navigation to final M03 unit closes menu and focuses heading. |

## Decision and limits
No new material publication blockers identified within the agreed scope. Prior 143 results and 23 additional assertions are separate evidence sets, not a rerun or a blanket accessibility certification. QA-0046 and all content/practice corrections are retained from 06/15; no duplicate content audit. Actual assistive technology/screen reader, native browser zoom, other browser/device/target network, external tool account access (including Figma where relevant), actual learner outcomes and live deployment smoke not independently checked here; no claim of full WCAG conformance, cross-device cloud synchronization or external playback. Live smoke remains a post-approval 09 task; real tool access can be verified before required learner tool actions. No new release gate introduced.

Recommend 00 approve the exact candidate for publication after reconciling owner evidence; only then 09 may publish the approved learner build, preserving existing progress and excluding NONPUBLIC materials, and do targeted live smoke. No merge, publishing, product changes or deployment performed by QA.
