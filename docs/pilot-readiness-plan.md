# PILOT-READY-01 — תוכנית הגעה לפיילוט עצמאי
2026-12-14 | Workstream 00 | v0.1 | תיאום ביצוע, לא אישור למסירה.
Baseline: 2d7e3d0db6da69da4b209ee3e11245ee79f480a1. [DEP-01](dependencies.md), [LEARN-01](handoffs/LEARN-01-pilot.md), [QA-R08](qa/review-reports/QA-R08.md), [MEASURE-01](handoffs/MEASURE-01-pilot-protocol.md). שערי P01–P06 ובעלותם נשארים במסמכי המקור; מזהי המשימות להלן הם לצורכי תיאום בלבד.

**עדכון D27 (2026-12-16):** [LEARN-03](handoffs/LEARN-03-pilot-studio.md) הוא דלתא פעילה, יעד תיאום 20.12.2026; היקף/שערי P01–P06 נשמרים, גרסת 0.2 להלן היסטורית. יש לבדוק מועמד אחרון וראיות תקפות לפי גרסה, לא להציג הערכות/הגשות שוטפות או חסימות ללומד. אין GO או קיצור QA. בדיקות חיצוניות/אנושיות לפי צורך קיים.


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

## 1. הגדרת הצלחה ומועמד למסירה
היעד: לומד מתחיל יכול לבצע את M01-U02 — מגרפיקה לחשיבה מוצרית — ללא תלות באתר, בחשבון ענן, ב-Figma או בהתקנת Skills, לאחר M01-U01. [CUR-01](handoffs/CUR-01-pilot.md). שלושה שיעורים, O01–04, 12 משבצות, 300 דקות נטו משוערות (120 לימוד, 120 תרגול, 60 הערכה/משוב). אין חובת קריאה באנגלית. אין שינוי בסילבוס, במחוון או בזמן. מועמד ציבורי 0.2: [HTML עצמאי](../content/drafts/M01-U02/learner/pilot-standalone.html), blob 39dcecc8cbcbe918e0120718bb1d4bcc3ef77b48; [מסמך הקפאה](../content/drafts/M01-U02/delivery-candidate.md). משימות A01/A06 ומפתחות פרטיים נשארים מחוץ לריפו. ההקפאה אינה אישור שימוש.

## 2. חבילת פעולות לסגירת שערים
| ID / שער | בעלים | הפעולה הבאה | ראיה נדרשת לפני סגירה | מצב ותלות |
|---|---|---|---|---|
| R01 / P01 | 01 + 03 + 05 | לאחד את KB-PILOT-02 ו-RB-PILOT-SRC-02 להמלצה מדויקת על גרסה 0.2; לאשר מקור/locator, זכויות שימוש מוגבלות לקישור והסבר מקורי, מקוריות ההמחשות; לבדוק R165 על רשת היעד או להציע החלפת קישור אופציונלי ל-R010 | אישור תחום שימוש משותף, קישורים תקינים או חלופה מתועדת, בדיקת דוגמה אנושית לפי ההמלצה | in_review; אין צורך באישור כל הקורפוס |
| R02 / P02 | 05 + 06 | להשוות HTML קפוא, שלושת השיעורים, הפעילויות והמחוון; לוודא את מפת O→R, 12 משבצות ו-120/120/60, הנחיות ברורות וחבילה פרטית נפרדת | דו״ח התאמה סופי ומזהי גרסה, ללא מפתחות בריפו | partial; מועמד קיים, ניתן לבצע מיד במקביל ל-R01 |
| R03 / P03 | 06 + חונכת | להכין/להפנות לערכת הכיול הפרטית הקיימת; החונכת מדרגת עצמאית 8 תשובות סינתטיות ורק לאחר מכן משווה לעוגנים; מבררים פערי 1/2, דגלים וגבולות 2/3 לפי הצורך, מתקנים ומדרגים מקרה חדש אם נדרש | אישור מתועד של כיול ותנאי עזרה/פרטיות; תיאור השוואתיות A01/A06 או מגבלותיה; בלי תשובות או ציונים אישיים בפרסום | not passed; ניתן להתחיל במקביל; 25–35 דק׳ הערכת הכנה לחונכת בלבד |
| R04 / P04 | 10 + 05/06 | בדיקה עצמאית של HTML המועמד בפועל: פתיחה מקומית, דסקטופ/מובייל, 320px reflow/zoom, מקלדת/focus, RTL/bidi, חלופות טקסט, קישורים, סדר פעילויות והפרדת הערכה. 10 בודקת ממצאים קיימים ולא מוסיפה שער | דו״ח QA לפי גרסה עם pass/fail/not_checked לכל בדיקה וראיות; כל החסמים הקריטיים טופלו או נבדקו מחדש, ואין קריטי שלא נבדק | partial; בדיקה ראשונית אפשרית עכשיו, סגירה אחרי R01/R02 ותנאי R03 הרלוונטיים |
| R05 / P05 | 04 + 11 + owner, בסיוע 02 | להכין הנחיות פתיחה, לוודא השלמת M01-U01 לפי התוכנית, זמינות לומד וחונכת, פורמט מסירה ומקום פרטי מאושר לתיעוד; להציג החלטת GO/NO-GO | אישור מפורש של בעלת הפרויקט לגרסה ולתנאים, לאחר P01–P04 | pending; הכנה במקביל, לא מסירה |
| R06 / P06 | 04 + 11 + 06 | לאחר אישור בלבד: לבצע MEASURE-01, לתעד זמנים ועזרה, עדויות לפי מחוון, משוב ותיקון; חזרה מאוחרת במודולים הקיימים | תיעוד פרטי בפועל, סיכום מגבלות והמלצות כלליות; 10 מאמתת תיקונים נדרשים | not_run; תלוי P01–P05 |

מקורות ביצוע: [KB-PILOT-02](research/KB-PILOT-02-final-source-review.md), [SRC-01](handoffs/SRC-01-pilot.md), [CONTENT-01](handoffs/CONTENT-01-pilot.md), [ASSESS-01](handoffs/ASSESS-01-pilot-readiness.md), [MEASURE-01](handoffs/MEASURE-01-pilot-protocol.md), [QA register](qa/findings-register.md).

## 3. סדר התקדמות ללא תאריכים מלאכותיים
- גל א׳: R01/R02/R03 והכנת R05 במקביל; 10 יכולה להתחיל R04 על blob קפוא. 02 מסייעת רק אם נדרשת הבהרת תנאי M01-U01.
- גל ב׳: תיקון ממוקד אצל בעל התוצר בהתאם לממצאים. שינוי גרסה מחייב זיהוי מחדש ובדיקה חוזרת של החלקים המושפעים (01/03, 06, 10 לפי העניין). לא משנים גרסה בשקט.
- גל ג׳: 00 מרכזת ראיות מהבעלים, 10 מסכמת QA, החונכת מאשרת כיול, ובעלת הפרויקט מחליטה R05. הכנות אינן אישור. אם שער אחד לא הושלם — NO-GO.
- גל ד׳: הפיילוט בפועל בלבד לאחר GO. משוב והמשך לפי MEASURE-01, לא הרחבה אוטומטית.

אין תאריך יעד מחייב לפני שיודעים את זמני הבדיקות והזמינות. CI של האתר, Firefox, בחירת ענן והערכת Skills פורמלית אינם תלות במסירה העצמאית; אינם מבוטלים או פטורים מבדיקות עבור המסלולים שלהם.

## 4. בקשת תוצר מכל שיחה
להעביר לשיחות הרלוונטיות (לא בוצעה שליחת הודעות אוטומטית):
- 01/03: השלימו R01 בשיתוף 05, על הגרסה הקפואה, בלי מחקר רחב נוסף. דווחו על כל פער זכויות/גישה/ראיה, והמלצת אישור מדויקת.
- 05/06: השלימו R02 עם גרסאות, מיפוי מטרות ומחוון והפרדת ערכות. 06: הנגישו לחונכת את הכיול הקיים בפרטי והסבירו את R03. אין צורך לכתוב יחידה נוספת.
- 10: בדקו R04 בפועל, תעדו את תוצאות הבדיקה והצמידו לגרסה. השתמשו ב-QA-R08 ובממצאים הקיימים; אין לסגור בדיקה שלא רצה.
- 04/11: הכינו את R05 עם 02 לפי צורך, והשתמשו בפרוטוקול MEASURE-01 הקיים. אין להתחיל איסוף נתונים או מסירה ללא אישור.
- 00: רכזו תשובות; דרשו רק את הראיות החסרות. לא לאשר במקום בעלי התוצרים.

פורמט דיווח קצר: מזהה R/P | בעלים | גרסת תוצר/commit | מה נבדק בפועל | pass/fail/not_checked/in_review | ראיה/קישור | פער שנותר | בקשת החלטה (אם יש). קישורים פרטיים נשארים מחוץ לריפו.

## 5. נקודות התערבות החונכת/בעלת הפרויקט
א. סקירת דוגמה אנושית ואישור שימוש ממוקד לאחר המלצת 01/03/05. ב. כיול אנושי עצמאי R03 (25–35 דקות משוערות, לא נמדד), לא AI במקום החונכת. ג. אימות דרישת קדם, זמינות, פרטיות ואישור GO ב-R05. ד. משוב מקצועי בפיילוט לפי החלוקה המאושרת (A07 20 דק׳ משוערות כחלק מ-300); זמן הכנה/בדיקה נוסף נמדד בנפרד ולא הוערך כאן. אפשר לרכז את א–ג לאחר הכנת חבילת ראיות, אך אין להחליף כיול עצמאי באישור מרוכז אוטומטי.

## 6. החלטת מוכנות (תבנית ריקה, לא החלטה בפועל)
| שער | מצב מתועד כרגע | ראיה ואישור סופי |
|---|---|---|
| P01 | in_review | ממתין |
| P02 | partial | ממתין |
| P03 | not passed | ממתין |
| P04 | partial | ממתין |
| P05 | pending | ממתין |
| P06 | not_run | רק אחרי GO |

גרסת מסירה: 0.2 מועמדת (או גרסה חדשה לאחר בדיקה). החלטה נוכחית: לא מוכן למסירה. החלטת GO מפורשת עתידית: טרם התקבלה. אם לא ניתן לפתוח חומר חיוני, אם פרטיות נפגעת או תנאי הערכה אינם תקינים או תוכן מטעה קריטי — לעצור/להשהות לפי MEASURE-01. שמירת הערכה ותצפיות בפורמט פרטי בלבד; לריפו רק סטטוס כללי, ראיות ציבוריות ולקחים שאושרו לפרסום.

## 7. גבולות
תוכנית ביצוע בלבד. לא נבדק HTML בדפדפן בשיחת 00, לא נפתחו חומרים פרטיים, לא נבחנה זמינות לומד/חונכת, לא בוצע כיול או אישור מקור. אין שינוי ב-LEARN-01, D15/D23, זכויות, תכולה, שעות או שערי איכות. אין תוכנית שבועית או רישום סיכונים חדשים בשלב זה.

## 2026-12-17 — current P0 coordination delta (supersedes historical status cells)
Exact 0.4 standalone and isolated site: R02 owner scope complete ([CONTENT-03](handoffs/CONTENT-03-pilot-site-acceptance.md), [ASSESS-04](handoffs/ASSESS-04-final-pilot-review.md)); no further 05/06 content signoff or calibration rerun requested. Overall P02 pending remaining gate evidence and 10 confirmation. R01: 03 and 05 documentary scope complete; 01/owner, human sample and target access or approved fallback remain. R03: unchanged calibration reused; 06/11 private device/export/record and protocol, consent/exposure remain. R04: [QA-R10](qa/review-reports/QA-R10.md) independent 140 distinct positive assertions plus latest 23/23 corrected native zoom delta; [DESIGN-04](handoffs/DESIGN-04-pilot-visual-review.md) scoped design fixes recorded. 08/10 remaining manual reading/bidi/AT, target device/network and final release checks; P04 partial. R05: 04/11/owner prerequisite, availability, private storage and explicit GO pending. R06 not_run. 09 retains release guards. No public deployment, no new gate pass; no repeat of unchanged checks. See PROJECT_JOURNAL 00 reconciliation 066632c12a63278e409b41256f5856aa3beb3da4.


## 2026-12-17 — 00 current gate reconciliation (supersedes earlier status cells)
[Journal evidence checkpoint](https://github.com/Liyanok/design-academy/blob/1964ff8f00673dffeb34e6222de9db1ec0aac690/PROJECT_JOURNAL.md). Exact frozen source 0.4 blob `ff70c5216768897fc1a904cea27bd2d28976d530`; corrected isolated site `3ac9171d9181c65f45fae506305894f17b62f589`. Earlier 0.2/0.3 status and action tables historical. No new gate or release approval.
| Gate | Current disposition | Reused evidence / only remaining action |
|---|---|---|
| P01 | pass — bounded exact-use | [KB-PILOT-02](research/KB-PILOT-02-final-source-review.md) final explicit owner approval, [R01](handoffs/R01-pilot-source-recommendation.md), [CONTENT-03](handoffs/CONTENT-03-pilot-site-acceptance.md); 4/4 human samples, 8/8 visuals, remaining L03 example, complete Hebrew fallback accepted. Actual optional external link accessibility on target network still not_checked. No repeat. |
| P02 | pass — frozen content and reviewed projection | CONTENT-03, [ASSESS-04](handoffs/ASSESS-04-final-pilot-review.md), [CUR-01](handoffs/CUR-01-pilot.md), independent QA-R10 parity and unchanged content in DESIGN-04 corrections. No further 05/06 review unless affected change; final exported artifact under P04. |
| P03 | open | Reuse bounded calibration and unchanged 34/34 + 810/810 checks. 06/11/10: existing private r1 target-device offline forms/export/readback with synthetic filler, private storage and consent/exposure procedures, human comparison limitation. [MEASURE-01](handoffs/MEASURE-01-pilot-protocol.md); do not repeat calibration or invent baseline. |
| P04 | partial | Reuse [QA-R10](qa/review-reports/QA-R10.md) 140 distinct assertions and corrected native zoom 23/23; [DESIGN-04](handoffs/DESIGN-04-pilot-visual-review.md) scoped capture review, UI fixes, local/remote tests. 10/09: only outstanding full-scale reading/bidi/AT and intended-device/network/private checks, exact release export/bundle/route validation and live smoke once authorized; do not call automated tests human AT. Critical unresolved checks block GO. |
| P05 | pending | 00 collect owner prerequisite knowledge/reinforcement, availability, target access, approved private storage/access/retention and final exact revision/surface explicit GO after P01–P04. 04/11 protocol already documented; no new owner review of P01/P02. Actual optional sample consent/exposure checked privately before sampling; declining does not block learning. |
| P06 | not_run | After authorized pilot only. |
**Next:** 09 prepares isolated nonpublic release candidate/manifest, without removing protections in current public build or deploying; coordinate one targeted evidence round with 10 (private 06/11 scope on actual device) and return only remaining blockers plus exact artifact. 00 consolidates owner confirmations and GO decision. Use existing MEASURE-01, no reauthoring/recalibration/research/new home/cloud dependency. No actual device/AT/private/export verification by 00; no public course delivery or new approvals inferred.


## 2026-12-17 — 00 owner conditions / remaining checks before pilot
[Journal](https://github.com/Liyanok/design-academy/blob/c31222f8f15d81604743b28518a53e1f0d680bd9/PROJECT_JOURNAL.md). 10 exact nonpublic RC independent delta passed in tested scope (22/22 hash verification, 37 distinct assertions); no fresh source/content/design/calibration needed. P01/P02 unchanged. Owner confirms 20 Dec availability and ordinary laptop/Internet; no advance access to actual target. Temporary private local storage acceptable in principle, details pending. Actual exposure/consent checked privately before any optional sampling; no individual records in public Git.
- P03: open. Existing private r1 offline form opening/partial synthetic entries/keyboard/export/readback and human derived-result confirmation on intended equipment remain, 06/11/10 + owner; do not repeat calibration. Verify safe storage and optional sampling conditions. If sample declined/unavailable, record missing evidence privately; no invented baseline/qualification.
- P04: partial. Screen-reader test explicitly deferred by owner and accepted as noncritical for this single-learner pilot only (not verified; no conformance claim); revisit before wider/commercial rollout or when needed. Reuse existing keyboard/axe/zoom/visual and compiled-artifact evidence. Complete actual-device/browser/network and essential readability/access check before learner starts; full human reading not checked in full. Actual approved live HTTPS/MIME/deep-link smoke after authorized deployment before access. Stop for critical defects; no automatic GO.
- P05: partial preparation: availability confirmed; M01-U01 knowledge or reinforcement, private storage restricted access/retention/deletion specifics, exact approved destination/revision, residual critical checks and explicit GO open. Target-device access cannot be claimed before 20 Dec; arrange checks then, not as completed today. No publication. P06 not_run.


## 2026-12-17 — D28 publish-first validation authorized
[Decision](../DECISIONS.md#workstream-00--d28-limited-publish-first-pilot-validation-2026-12-17). P01/P02 passed bounded exact-use; P03/P04/P05 not passed. Owner approved prerequisite reinforcement and restricted temporary local records through analysis then delete identifiable data, keep generalized conclusions. Owner authorizes deployment of exact approved learner-facing RC `03e4b17a37196423fb1e824260509de826bec8d6` for live website validation first, in separate public path preserving incumbent preview, no private instruments/records, no other course release. 09 verify 22-file manifest, deploy only those approved public learner files and validate HTTPS/MIME/hash/assets/11 routes and refreshes/no private routes with rollback. Report actual link and smoke result. Owner checks published site, target laptop/network on 20 Dec before learner starts. Private runtime/consent checks still needed for optional sampling; no new calibration. 00 reconciles final learner-run readiness; publication authorization is not learner GO. No repeat of already valid QA. See [journal](https://github.com/Liyanok/design-academy/blob/6cb17433d07856d0422f3096b52fd6cfe6f1170c/PROJECT_JOURNAL.md).
