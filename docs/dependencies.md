# DEP-01 — מפת תלויות וחסמים
2026-12-14 | Workstream 00 | v0.1 | management coordination, not a new approval
Baseline: main 2d7934a5e9994c15296377adc03087fe4a3239ec, [current status](../PROJECT_STATUS.md), [decisions](../DECISIONS.md), [LEARN-01](handoffs/LEARN-01-pilot.md), [QA-R08](qa/review-reports/QA-R08.md). Statuses are documentary; recheck at execution. No duration-based critical-path calculation: actual task estimates unavailable.


## D27 — תיאום P0 פעיל ל-20.12.2026 (16.12)
[LEARN-02](handoffs/LEARN-02-studio-transition.md) ו-[LEARN-03](handoffs/LEARN-03-pilot-studio.md) קובעים את הדלתא; D26 בתוקף. הטבלאות המקוריות הן חתך היסטורי במקום שבו הן סותרות עדכון זה. יום א׳ 20.12 יעד התחלה מאושר, לא GO. P01–P05 הם שערי איכות והפעלה בלבד, לא נעילת לומד.
| סדר P0 / בעלים | תוצר וראיה נדרשת | מצב מתועד, לא אישור |
|---|---|---|
| 1 — 05/06 | חבילה אחת קפואה + manifest, HTML/PDF בפורמט המסירה בפועל, O01–04/R01–04, צ׳קליסט, משוב עצמי, ללא ציונים/הגשה/נעילה או זמן בחומר לומד; תנאי A01/A06/S4 ומפתחות פרטיים | 0.3 ו-private v0.4-r1 נבדקו בעבר; דלתא ו-joint acceptance פתוחים P02/P03 |
| 2 — 01/03 עם 05 (במקביל) | R01 על ההקפאה המדויקת, claim/locator/rights, מקוריות, רשת יעד או חלופה, סקירה אנושית ואישור שימוש | P01 in_review; אין אישור כל הקורפוס |
| 3 — 02 | אישור יעדים, CF3/K1–2/S4, 300 דקות פנימיות וידע מקדים M01-U01; אין מבחן קדם או נעילת ניווט | אישור דלתא נדרש |
| 4 — 10 | QA עצמאי על exact freeze ופורמט בפועל; QA-0029/0030, פתוחים רלוונטיים, ידני visual/bidi/AT, מכשיר ורשת יעד, פרטיות; retest מושפע | P04 פתוח; 24/24 author ו-37/37 independent browser על 0.3 בלבד |
| 5 — 11/04 עם 06 (הכנה במקביל) | MEASURE-01 דלתא, רשומה פרטית, מדגם אופציונלי, חשיפה לפני baseline, סיוע/עצמאות/תיקון/לחץ/זמן חונכת; חסר ראיה אינו אפס | לא אומתה הכנה מעודכנת; P06 not_run |
| 6 — 00/04/11 + owner | P05: ידע מקדים/חיזוק, זמינות, פורמט, חשיפה קודמת, מקום פרטי מאושר, אישור מפורש לגרסה אחרי P01–P04 | not_checked; אין GO |
P03: כיול אנושי 0–2 קיים בהיקף מוגדר; 34/34 ו-810/810 בדיקות כללים קודמות. אין כיול חוזר ללא שינוי קריטריון/בעיה; תנאי A01/A06, target-device/export, QA ותיאום עדיין נדרשים. A01 רק לפני חשיפה; אם PDF קודם נמסר/נחשף, לברר ולא לשחזר baseline. אין חובה להשתתף במדגם או להגיש תרגילים. אין להסיק כשירות מ-AI או השלמה.
**בקשת ראיות לכל בעלים:** עד לפני החלטת P05, עדכנו במסמך הקנוני: P/DEP, path+version/commit, בדיקה בפועל, pass/fail/not_checked או N/A מנומק, ראיה, reused/new והיקף תוקף, פער/בעלים/פעולה הבאה. אין סגירה לפי תכנון או דיווח ללא ראיה. 00 מרכזת; אין שליחת הודעות אוטומטית לשיחות. P1 אתר/ענן/Skills רק לאחר כיסוי P0 ובמסגרת אישורים; אינם תלות. אם חסם אמיתי נשאר ב-20.12, להציג NO-GO ממוקד ולא לעקוף שער.

## 1. Three independent delivery tracks
A. Standalone learning pilot: P01/P02/P03 may progress in parallel with P04 checks on the frozen candidate. P04 final acceptance requires exact final artifact, source/rights and assessment separation; P05 preparation can begin independently, explicit release permission only after P01–P04. All P01–P05 must resolve before P06. No new gate or required order beyond LEARN-01.
B. Website: approved design and synthetic development can continue; latest cited CI failure and independent visual/accessibility QA block next eligible deployment/release at their existing gates. Real content integration needs approved export and validation; synthetic work is not evidence of actual pilot readiness.
C. Cloud and AI validation: isolated experiments advance under existing scope; neither production database choice nor formal Skill activation is a prerequisite for A. Required before their own production adoption, not waived.

## 2. Dependency register
| ID | Blocks / affected output | Upstream → receiving owner | Current blocker / required evidence |
|---|---|---|---|
| DEP01 | A: P01 | 01 + 03 + 05 → 00/10 | Exact-use claim reviews recommend bounded use; record joint approval, final rights/access, original asset provenance, human sample. Recheck optional NIST link on intended network. [KB-PILOT-02](research/KB-PILOT-02-final-source-review.md), [SRC-01](handoffs/SRC-01-pilot.md). No entire-corpus approval required. |
| DEP02 | A: P02 | 05 + 06 → 10 | Frozen 0.2 standalone candidate exists, structural alignment recorded. Confirm integrated 12 slots/300 min, O01–04/R01–04, private task separation and exact version. [Delivery](../content/drafts/M01-U02/delivery-candidate.md), [ASSESS-01](handoffs/ASSESS-01-pilot-readiness.md). |
| DEP03 | A: P03 | 06 + mentor → 10/00 | Human calibration not completed; compare blinded sample ratings, resolve material differences, check private comparable tasks and assistance. Sanitized confirmation only. DEP02 draft inputs available; need not wait for full site. |
| DEP04 | A: P04 | 10 + 05/06 → 00 | Actual browser/RTL/accessibility/links/private separation independent QA open. Begin on frozen candidate; final pass depends on final P01/P02 evidence and relevant P03 controls. Retest changed artifacts. [QA-R08](qa/review-reports/QA-R08.md). |
| DEP05 | A: P05/P06 | 04 + 11 + owner → 00 | M01-U01 prerequisite, availability, approved private records/access/retention, format and explicit run authorization. Prepare in parallel; run only after P01–P05. [MEASURE-01](handoffs/MEASURE-01-pilot-protocol.md). |
| DEP06 | B: next eligible development deploy | 09 → 08/10 | Latest cited CI run 48600173485 failed; full Firefox accessibility scan not passed. Diagnose and retest; keep full gate. Clean captures required for 08 review. [TECH-18](handoffs/TECH-18-pilot-render-preflight.md). |
| DEP07 | B: actual application visual review | 09 → 08 + 10 | Need exact clean build/screenshots and independent visual/interaction/accessibility review, including previous route contamination findings. [Actual app review](design/actual-app-review-v01.md). |
| DEP08 | B: approved content on site | 01/03/05/06 + 10 → 09 | Approved versioned content/asset export with appropriate rights and private slot separation; validate actual rendering and route behavior. Synthetic render preflight is not approval or import. Standalone A remains independent. |
| DEP09 | C: production account/progress | 12 → 07/09/10 + owner | Firebase Spark approved for isolated synthetic integration; hosted POC evidence verified. Production scope/privacy/retention, recovery/backup, real-device QA and release approval remain open. [CLOUD-23](cloud/CLOUD-23-integration-architecture.md), [CLOUD-22](cloud/CLOUD-22-provider-recommendation.md). |
| DEP10 | C: formally validated Skills | 01 + independent reviewer → 00 | Eight transfer runs, zero full preliminary passes; human review and Gate C open. Limited manual draft use only, no assumption of quality uplift. [SKILL-01](handoffs/SKILL-01-draft-use.md), [results](../evals/results/TR-UXP-01-windows-summary.md). |
| DEP11 | A: expansion after pilot | 04/11 + 10 → 02/05/06/00 | Actual P06 evidence, delayed retrieval where applicable and prioritized remediation; do not demand measured learning outcomes before pilot. No automatic expansion or curriculum change. |

## 3. Workstream disposition
| Stream | May proceed now | Wait / avoid |
|---|---|---|
| 00 | Coordinate evidence and identify blockers | No substitute approval for owners or learner release |
| 01 | P01 exact-use closure, human eval preparation | Broad corpus/Skill expansion not required for pilot |
| 02 | Clarify prerequisite and existing scope if needed | No redesign of approved syllabus without evidence |
| 03 | Confirm exact pilot rights/access with 01/05 | Broad source collection not required |
| 04 | P05 preparation and readiness coordination | Stage 9 findings until actual pilot |
| 05 | Resolve candidate issues raised by 01/03/06/10; version freeze | Bulk authoring before pilot learning |
| 06 | Private calibration and integration checks | Scoring/competency decisions without calibrated evidence |
| 07 | Maintain approved PRD; coordinate account requirements with 12 | Production cloud scope change before evidence and approval |
| 08 | Review clean current captures or exact build when available | New visual directions or polish based on contaminated captures |
| 09 | CI/Firefox investigation, actual rendering preparation | Import unapproved content; optional features while gate blocked |
| 10 | Independent candidate checks and focused retests | Another general audit merely to accumulate findings; gate closure without evidence |
| 11 | Prepare private measurement protocol and recording with owner | Empirical conclusions before P06 |
| 12 | Approved Firebase Spark isolated synthetic integration and architecture/handoffs | Production data, real account onboarding, unapproved settings or spend |

## 4. Coordination contract
Report DEP ID, owner, exact artifact/commit, status (ready/blocked/in_review/not_checked), remaining evidence and receiving workstream. A reported handoff is not automatic execution in another chat. Keep QA finding IDs and LEARN-01 gates canonical; DEP IDs are references only. The mentor/owner remains responsible for human calibration and approvals; preparation can be delegated, not the actual human judgment. Prefer pilot-critical resolution and targeted maintenance over more general research or feature expansion. This is a dependency map, not a weekly plan, risk register or new pilot protocol.


## Execution follow-up
[PILOT-READY-01](pilot-readiness-plan.md) translates DEP01–05 and DEP11 into a concrete pilot-readiness action plan. No change to dependencies or gates.


## 2026-12-17 — 00 readiness reconciliation delta
Current gate decisions and outstanding dependencies: [PILOT-READY-01 latest reconciliation](pilot-readiness-plan.md#2026-12-17--00-current-gate-reconciliation-supersedes-earlier-status-cells) and PROJECT_STATUS. DEP01 satisfied for exact frozen 0.4 scoped source use (owner accepted Hebrew fallback; optional target link access not_checked); DEP02 satisfied for integrated frozen content/review projection (final delivery artifact check is DEP04). DEP03 existing bounded calibration/rule evidence reusable; private device/export/record/procedure and comparison limits remain. DEP04 independent original QA and corrected native zoom delta reusable; only outstanding manual/target/private/final release artifact checks remain. DEP05 owner prerequisite, availability, storage, consent/exposure process and explicit GO open. DEP11 after actual pilot only. 09 may prepare isolated nonpublic release candidate; no deploy/GO or changed dependency. Earlier status cells superseded where inconsistent; no other dependency revalidated.
