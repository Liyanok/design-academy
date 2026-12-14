# R02 — standalone pilot candidate 0.3: final author integration and browser preflight
2026-12-14 | Workstream 05 | candidate for independent review; not release authorization
Supersedes 0.2 delivery snapshot for future retests; historical evidence retained. [PILOT-READY-01](../../../docs/pilot-readiness-plan.md), [LEARN-01](../../../docs/handoffs/LEARN-01-pilot.md), [ASSESS-01](../../../docs/handoffs/ASSESS-01-pilot-readiness.md), [KB-PILOT-02](../../../docs/research/KB-PILOT-02-final-source-review.md), [RB-PILOT-SRC-02](../../../sources/reviews/RB-PILOT-SRC-02.md).

## Exact delivery candidate
[Standalone HTML](learner/pilot-standalone.html), blob **9df8bf1183b278f07bbf82bf0acab2023cbbf569**, HTML commit 7f7e4e7aa028166c142e1190a75b88322311271a; final related source commits through bfb3789604e24da22e2150953927044e10631438. [Pinned file](https://github.com/Liyanok/design-academy/blob/7f7e4e7aa028166c142e1190a75b88322311271a/content/drafts/M01-U02/learner/pilot-standalone.html). Save raw and open locally; no site, account, Figma, network or third-party runtime dependency for core content. Optional English links need network. Do not deliver before P01–P05 and private A01. The source Markdown remains canonical; HTML is a frozen delivery derivative.

## Delta from 0.2 (R01/R04)
- Removed three duplicate practice-screen links in both learner Markdown and HTML; moved embedded visual immediately after the scenario and its single link. All three screens and text alternatives retained. Changed nested practice-screen headings for clearer hierarchy.
- Applied 03's explicitly suggested optional-link fallback: R165 NIST Usability Testing → R010 GOV.UK Using moderated usability testing. On 14 Dec R010 public page returned readable HTML in the research environment; relevant sections lines 70–80, 88–102 describe actual participant task observation. Link-only use, no reproduced material. The actual usability definition is unchanged; R165 and the prior definition evidence (including R077 per 03) remain internal professional traceability. R010 is enrichment about testing, not a substitute definition. Learner network access still not verified.
- No change to goals, examples' data, time, rubric, source claim status, requirements or approved decisions. No new asset or paid service. 01/03 scoped delta review and human sample approval remain required; their exact-use recommendations on 0.2 are not automatically approvals of 0.3.
- Original author provenance: five lesson figures created in 05 with original HTML/CSS and fictional data; three practice screen mockups created by 06 with original fictional data. No copied third-party screenshot/asset introduced. Existing source rights reviews recommend link/original explanation only, not legal clearance or a blanket corpus approval.

## Exact current inputs (read back)
| File | Blob |
|---|---|
| learner/README.md | 008633f663a32ff3d0ed4c0b289384273d36f362 |
| learner/M01-U02-L01.md | 603566e32550f7f5298416a9dac311d57c2308c2 |
| learner/M01-U02-L02.md | 5ff5a459b115b4462d452a4f3cb0d061c48f96be |
| learner/M01-U02-L03.md | 840e37fa044058b3804e49fae937b3f38b256026 |
| learner/practice.md | a219bf8d3b89ee3439df07830a61854d1e6fe395 |
| learner/glossary.md | cd20f493280cd878550ab2edf88fc013c066bfcd |
| learner/practice-screens.html | 72d470cd1456ebafe54395326157ea5d2111c640 |
| illustrations.html | a6679f749287188f8cdd2f2cd5c1d6da062187fd |
| unit README.md | 01441abeefb1d8fd77663451bfbbc5a1114b9f98 |
| docs/assessment-pilot.md v0.3 (rubric v0.2) | f6429a640bb790161e071a4424aef09bf123d2f4 |

## R02 structural/content reconciliation (05 author-side)
| Objective / rubric | Taught | Evidence in public practice and final assessment specification |
|---|---|---|
| O01 / R01 | L01 user, goal/task, context, facts vs assumptions | A03–05 context and role; A06 same criterion per assessment v0.3 |
| O02 / R02 | L02 problem vs feature, need/obstacle and constraints | A03–05 problem formulation without prescribing solution; A06 same criterion |
| O03 / R03 | L03 three distinct grounded observations | A03 guided one worked observation + two others; A04 partial scaffold; A05 independent scenario with three observations; A06 same criterion |
| O04 / R04 | L03 plausible task impact and observed vs inferred behavior | Each observation tied to possible consequence; A06 same criterion |
Recomputed 12 slots: A01=10, A02=10, L01=30, L02=35, L03=35, A03=45, A04=45, A05=30, A06=20, A07=20, A08=10, A09=10; 120 instruction +120 practice +60 assessment/feedback/revision =300 estimated minutes. All 17 glossary terms present, 5 lesson figures and 3 practice screen sections present. 17 unique IDs, 29 internal anchor occurrences, no missing targets; exactly one link to each practice screen; 8 distinct external enrichment links. Bounded scan no internal CL/author/rubric markers or external assets/script/iframe. Spot-checked all three scenario data and instructions, graduated support, no AI answers in A05, no notes or AI for A01/A06 and neutral clarification/accessibility. A01 and A06 not in public file. 06's existing private variant review/near-transfer scope remains; 05 did not access private keys or compare private task content. No actual timing, calibration, learner performance or measured equivalence. R02 author-side pass for structure/content; final integrated 06 confirmation and independent QA remain.

## Actual automated browser evidence (05 preflight)
Isolated branch [qa/pilot-standalone-2026-12-14](https://github.com/Liyanok/design-academy/tree/qa/pilot-standalone-2026-12-14) from bfb3789604e24da22e2150953927044e10631438. Workflow commit 73a747e3b1164b082444d0b02230406acca03ba4, read-only contents permission, no merge/deploy, isolated temporary Playwright 1.51.1 + axe-core 4.10.3. [Actions run 49255544124](https://github.com/Liyanok/design-academy/actions/runs/49255544124), [job 151536129862](https://github.com/Liyanok/design-academy/actions/runs/49255544124/job/151536129862), completed success. Job first asserted exact git hash-object matches candidate blob. Logs retrieved and inspected, explicit PASS and 24 true assertions:
| Check | 1280px | 390px | 320px |
|---|---|---|---|
| file:// opening in Chromium offline context; no page error; all 8 visual sections | pass | pass | pass |
| document Hebrew language and computed RTL | pass | pass | pass |
| document reflow, scrollWidth/clientWidth | 1280/1280 | 390/390 | 320/320 |
| internal targets | pass | pass | pass |
| first Tab focus on skip link | pass | pass | pass |
| Enter on skip link updates hash | pass | pass | pass |
| practice link a04 click updates hash | pass | pass | pass |
| automated axe WCAG 2/2.1 A/AA-tagged scan | 0 violations | 0 violations | 0 violations |
This does not establish WCAG conformance, keyboard traversal end-to-end, focus transfer after skip link, full bidi, table keyboard scroll, text equivalence, 200% actual browser zoom, real-device or AT/screen-reader usability; those were not tested. No visual screenshots inspected. Offline local opening in CI is verified, target network/device access is not. Local tool container raw GitHub DNS still failed; isolated CI resolved the actual browser preflight without publication.

## Remaining gates and handoff
- R01/P01: 01+03 verify narrow delta, exact use and scope, owner human sample/approval and target access. Do not repeat full source research.
- R02/P02: 05 delivers frozen 0.3; 06 confirms final unchanged assessment mapping, separate private variants/keys and overlap; independent acceptance remains.
- R03/P03: 06 + mentor blind-score eight private synthetic calibration responses, compare and rerate if necessary, keep materials/ratings private. 05 cannot perform human assessment.
- R04/P04: 10 reviews actual 0.3, adopts automated logs as evidence in scope, independently tests remaining items (200% zoom, full keyboard/focus and scroll, visual readability and bidi, equivalence, AT and target access as applicable, privacy); no closure of QA-0023 or P04 by this author. Pilot timing/learning outcomes remain unmeasured.
- R05/P05: 04/11/owner confirm M01-U01 prerequisite, availability, private storage, explicit GO on current version after gates. P06 not_run.
No approved scope or gate changed; no formal release or site publication. Do not start next unit before actual pilot feedback. 
