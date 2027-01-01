# CONTENT-M03 — ארבע יחידות UI & Interaction Design (05)

2027-01-01 · **ready_for_professional_review — author static scope**, draft PRs only. לא אישור שילוב/פרסום.

בסיס משותף מדויק: [SRC-M03 b0dd367](https://github.com/Liyanok/design-academy/commit/b0dd3674b3450e6c73295c77302d1f6c52d2091a), [מפת המקורות](SRC-M03-integrated-learning-route.md), D27, LEARN-M01, סילבוס M03. 12/12 עוגנים ו-12/12 תרגולים. 35h פנימי 10/17/8 ללא שינוי. אין תצוגת זמן, ציונים, הגשה או נעילת ניווט ללומד.

## מועמדים מדויקים

| יחידה | PR | HEAD | CF · ל/ת/מ | QA סטטי | תוצרים |
|---|---|---|---|---|---|
| M03-U01 — רכיבים ופעולות | [#17](https://github.com/Liyanok/design-academy/pull/17) | [672ae7bf](https://github.com/Liyanok/design-academy/commit/672ae7bfafa5174a3dcfceb7e0cad90c4dbbec10) | CF4 · 3/4/2 | 16 PASS | [manifest](https://github.com/Liyanok/design-academy/blob/672ae7bfafa5174a3dcfceb7e0cad90c4dbbec10/content/drafts/M03-U01/manifest.json) · [review](https://github.com/Liyanok/design-academy/blob/672ae7bfafa5174a3dcfceb7e0cad90c4dbbec10/content/drafts/M03-U01/review.md) · [HTML](https://github.com/Liyanok/design-academy/blob/672ae7bfafa5174a3dcfceb7e0cad90c4dbbec10/content/drafts/M03-U01/learner/unit-review.html) |
| M03-U02 — טפסים, כתיבה ומניעת שגיאות | [#15](https://github.com/Liyanok/design-academy/pull/15) | [8392ebe0](https://github.com/Liyanok/design-academy/commit/8392ebe04994f5cfe099ccdfbdf5329a17184813) | CF4 · 3/5/2 | 16 PASS | [manifest](https://github.com/Liyanok/design-academy/blob/8392ebe04994f5cfe099ccdfbdf5329a17184813/content/drafts/M03-U02/manifest.json) · [review](https://github.com/Liyanok/design-academy/blob/8392ebe04994f5cfe099ccdfbdf5329a17184813/content/drafts/M03-U02/review.md) · [HTML](https://github.com/Liyanok/design-academy/blob/8392ebe04994f5cfe099ccdfbdf5329a17184813/content/drafts/M03-U02/learner/unit-review.html) |
| M03-U03 — ניווט ודפוסי משוב | [#16](https://github.com/Liyanok/design-academy/pull/16) | [bfbd07d7](https://github.com/Liyanok/design-academy/commit/bfbd07d7c78d3f39979f8b2358607bd8ad7f49ae) | CF3 · 2/4/2 | 16 PASS | [manifest](https://github.com/Liyanok/design-academy/blob/bfbd07d7c78d3f39979f8b2358607bd8ad7f49ae/content/drafts/M03-U03/manifest.json) · [review](https://github.com/Liyanok/design-academy/blob/bfbd07d7c78d3f39979f8b2358607bd8ad7f49ae/content/drafts/M03-U03/review.md) · [HTML](https://github.com/Liyanok/design-academy/blob/bfbd07d7c78d3f39979f8b2358607bd8ad7f49ae/content/drafts/M03-U03/learner/unit-review.html) |
| M03-U04 — נגישות ו־RTL בפועל | [#14](https://github.com/Liyanok/design-academy/pull/14) | [c8eb39d3](https://github.com/Liyanok/design-academy/commit/c8eb39d33aff63b12cf0d1aaff45981aa4c2f83a) | CF3–4 · 2/4/2 | 18 PASS | [manifest](https://github.com/Liyanok/design-academy/blob/c8eb39d33aff63b12cf0d1aaff45981aa4c2f83a/content/drafts/M03-U04/manifest.json) · [review](https://github.com/Liyanok/design-academy/blob/c8eb39d33aff63b12cf0d1aaff45981aa4c2f83a/content/drafts/M03-U04/review.md) · [HTML](https://github.com/Liyanok/design-academy/blob/c8eb39d33aff63b12cf0d1aaff45981aa4c2f83a/content/drafts/M03-U04/learner/unit-review.html) |

כל PR כולל 12 קבצים בנתיב היחידה בלבד (אומת מול רשימת קבצים ב-GitHub), 3 checkpoints נפרדים לשיעורים ו-commit QA רביעי. כל tree אומת מול SHA של העותק המקומי לפני עדכון ref לא כפוי. מקור Markdown, illustrations.html, projector Pandoc/lxml ותצוגת learner/unit-review.html מסונכרנים; manifest עם SHA-256, מקור/locators בשיעורים, ראיה/קריטריונים בתרגול וב-review. ארבע המחשות-חבילות מקוריות (3 figures בכל יחידה, 12 סך הכול), ועוד 12 השוואות אחרי ניסיון סגורות בתוך details. אין נכסי ספק, מפתחות חיים או נתוני לומד.

## דגשים וראיות לפי יחידה

- U01: החלטת button/link ועדיפויות, radio/checkbox/select/input, Main component/Instance/Variant עם עדכון מקור בשני מופעים ו-override. הוראות Figma מבוססות SRC-M03; ראיה אמיתית נדרשת בקובץ עריך, לא תרשים.
- U02: label/helper/format, conditional validation עם ארבעה מצבים, מסלול יצירה/עריכה, כשל שירות ושימור, הצלחה לאחר אישור ויציאה/ביטול.
- U03: Tabs/ניווט/תפריט, Modal/Drawer/Popover ועמוד מלא, מפרט מיקוד ורקע, states + Figma hotspot/trigger/action ומפת תקין/התאוששות CF3. הדמיית אירוע בלבד.
- U04: POUR/alt/headings, ניגודיות מחושבת לזוג דמה, keyboard/focus/name/role/state/target, דמו מקומי ללא שליחה, טופס RTL/LTR/טקסט מעורב/reflow. מפרט actual/expected/not_checked; לא תאימות WCAG.

## יישום הלקחים מ-M01/M02

מפת דרך עם שמות ותפקיד לכל שיעור; מקור עם locator, שאלה, עצירה ונתיב עברי מחליף מקטע בלבד; גשר משותף מסומן בכל שיעור. פעילויות מודרך–חלקי–עצמאי ב-CF4/3–4, ב-CF3 מודרך; גרסה ראשונה עצמאית לפני סיוע מותאם, עצירה במקרה תקיעות ושימור נפרד של ניסיון וסיוע. צ׳קליסט לפני ניסיון; דוגמת השוואה בהקשר אחר אחרי ניסיון בלבד, משוב עם ראיה–פער–תיקון–בדיקה. התרשימים הם המחשה ולא אפליקציה; אין שינוי גאומטריה באמצעות שכבת מדידה. אין צורך להמציא פגם. אין שכתוב חומר קודם או מחקר חוזר.

## QA עצמי והגבלות

66/66 בדיקות סטטיות עברו (16/16/16/18), כולל ייחוד IDs, ניווט ועוגנים, RTL, 3 figures ו-3 disclosures סגורים בכל יחידה, תוויות מקור/HTML, רשימות קריטריונים סמנטיות, נתיבי מקור/חלופה/גשר, קישור label/input בדמו, bidi, היעדר נכסים חיצוניים ו-rebuild דטרמיניסטי. תוקנה התאמת ID/for בעת הפקה; דמו המקלדת לא נבדק בפועל. נבדק מקור חזותי, לא צילום מסך רינדור. GitHub PR file lists הוכיחו בידוד 4/4. 
Not_checked: דפדפן אמיתי (Playwright קיים, Chromium executable חסר), Figma editor בפועל, AT/zoom/target, מקור חיצוני מחדש, הבנת לומד/זמן. אין לטעון ל-66 בדיקות דפדפן או לראיית כשירות. אין דרישת כלי/חשבון בתשלום חדש. AI-EFF-01: מקורות קיימים, build ו-QA דטרמיניסטיים; זמן/טוקנים/מכסה לא זמינים למדידה בת השוואה. אין טענת חיסכון.

## העברה לביקורת — לא שילוב

- 06: ביקורת לתרגולים, ראיות CF4/4/3/3–4, רמת תמיכה/עצמאות, צ׳קליסט ודוגמאות אחרי ניסיון; ללא כיול חוזר או מחקר מקורות.
- 15: בהירות והדרגתיות, שקילות החלופות, גשר משותף, איכות המחשה, דיוק הוראות ומעבר בין שיעורים. לא ביקורת כפולה של 06.
- 10: אימות ממוקד בדפדפן אמיתי (רוחבי 320/375/רחב, קישורים, details, RTL, bidi, focus, input label, keyboard demo) וב-Figma מורשה (component/instance/variants ו-prototype), AT/zoom לפי זמינות. לא מחקר חוזר או חזרה על בדיקות סטטיות שכבר עברו ללא שינוי.
- 00: ריכוז ביקורת והחלטה; 09 רק לאחר אישור שילוב ובידוד חומרי לומד. מודולים M01/M02 והאתר החי לא שונו.

המלצת מודל: GPT-6.2 Sol medium ל-06/15; low/כלים דטרמיניסטיים ל-10, medium/high רק כשמתגלה כשל בפועל המחייב ניתוח. אין אישור מיזוג או פרסום.

## 2027-01-01 — תיקון ממוקד בעקבות ASSESS-M03 (06)

[ASSESS-M03](ASSESS-M03-integrated-practice-review.md) ב-64a228ed: שני פערי P1, ללא ממצאים ביחידות U02/U03. 05 יישם שני תיקוני ראיות בלבד ב-A03, בלי שינוי שיעורים, המחשות, מקורות, שעות או CF. הראיות והטבלה לעיל נשמרות עבור המועמד המקורי; להלן הגרסאות העדכניות לביקורת:

| יחידה | PR | HEAD עדכני | דלתא |
|---|---|---|---|
| U01 | [#17](https://github.com/Liyanok/design-academy/pull/17) | [be6b237f](https://github.com/Liyanok/design-academy/commit/be6b237f86be0f09e185443fc4e9cb2bf32393fb) | M03-F1: Component set עם State, שני Instances מאותו Variant לניסוי מקור, מעבר Variant באותו Instance ללא Detach, צ'קליסט ומשוב; expected/not_checked בהיעדר עורך |
| U02 | [#15](https://github.com/Liyanok/design-academy/pull/15) | 8392ebe04994f5cfe099ccdfbdf5329a17184813 | ללא שינוי |
| U03 | [#16](https://github.com/Liyanok/design-academy/pull/16) | bfbd07d7c78d3f39979f8b2358607bd8ad7f49ae | ללא שינוי |
| U04 | [#14](https://github.com/Liyanok/design-academy/pull/14) | [e562c818](https://github.com/Liyanok/design-academy/commit/e562c81838565e7a1210a935009bde8976172d6b) | M03-F2: כלל שעה 24h, שגיאה 25:70 ותיקון 15:30, סדר קריאה/Tab/Shift+Tab מסומן בשני כיוונים עם name/role/state; Modal לפי רלוונטיות, יעדי מיקוד וחזרה; actual רק אם נבדק |

ראיות: ב-[U01 review](https://github.com/Liyanok/design-academy/blob/be6b237f86be0f09e185443fc4e9cb2bf32393fb/content/drafts/M03-U01/review.md) וב-[U04 review](https://github.com/Liyanok/design-academy/blob/e562c81838565e7a1210a935009bde8976172d6b/content/drafts/M03-U04/review.md), צ'קליסט ומפרט ב-practice.md וב-unit-review.html, manifest SHA-256 עדכני. בדיקות דלתא עברו ב-2/2: נוכחות ההנחיות והקריטריונים ב-HTML; השוואה מדויקת של A01/A02, רפלקציה ושאר sections מול הגרסה הקודמת; 3 details סגורים בכל יחידה; rebuild דטרמיניסטי; hashes ו-diff --check. רק ארבעה קבצים בכל יחידה השתנו (practice, projection, review, manifest). עדכון ref עם lease, tree זהה למקומי ו-PR metadata מאומתים. 66 בדיקות קודמות תקפות בהיקף שלא שונה ולא הורצו שוב. Figma, runtime/AT, יעד ולומד not_checked. שני ה-PRs נשארו draft. אין שינוי אתר, מיזוג או פרסום.

הבא: 06 מאמת רק F1/F2 ב-heads החדשים; 15 ביקורת בהירות נפרדת, 10 אימות טכני לפי הראיות, 00/09 בהתאם לאישור. אין לפתוח מחקר או כיול מחדש.

## 2027-01-01 — QA-R17 תיקוני בהירות והמחשות (05)

[QA-R17](../qa/review-reports/QA-R17-M03-pedagogical.md) · חמשת הממצאים QA-0046–0050 תוקנו בלבד. גרסאות עדכניות מדויקות לשילוב מבודד לאחר אימות דלתא 15:

| יחידה | PR | HEAD | QA דלתא סטטי | שינוי |
|---|---|---|---|---|
| U01 | [#17](https://github.com/Liyanok/design-academy/pull/17) | [115516a4](https://github.com/Liyanok/design-academy/commit/115516a485ea6e76d89cdd07848d12078942fe3a) | 7 PASS | QA-0046: הבחנת Button/Link ו-Switch/Checkbox בגשר משותף |
| U02 | [#15](https://github.com/Liyanok/design-academy/pull/15) | [1b108c97](https://github.com/Liyanok/design-academy/commit/1b108c97f53da295ec0f8fab0c4f60dafb60e4e6) | 9 PASS | QA-0046/0047: כלל שימור/שליחת ערך מוסתר משותף; תאריך זהה להנחיה בשתי ההמחשות; בדיקת זמינות לפני הצלחה |
| U03 | [#16](https://github.com/Liyanok/design-academy/pull/16) | [8f3b996c](https://github.com/Liyanok/design-academy/commit/8f3b996cd920b1fc2de83efa771e28e6dad8e9cb) | 7 PASS | QA-0048: הפרדת Empty אמיתי וריק מסונן, פעולה לכל מצב, כשל ← Retry ← טעינה בסדר RTL |
| U04 | [#14](https://github.com/Liyanok/design-academy/pull/14) | [278ce7b6](https://github.com/Liyanok/design-academy/commit/278ce7b69d81236cd9b9a80944f4d47df9be76ee) | 14 PASS | QA-0046/0049/0050: יעד WCAG 2.2 AA והכוונת אייקונים בגשר; הפרדת 2.4.7/2.4.11; שלוש חלוניות צרות באותו רוחב 220 CSS px, אותם ערכים ופעולות, שמירה נחתכת רק בגרסה הלקויה, תיקון RTL/LTR ללא היפוך ידני |

37 בדיקות דלתא סטטיות (7/9/7/14) עברו; קריטריוני הממצאים במקור וב-HTML, מיקום בגשר המשותף, פורמט תאריך, מועד בדיקת זמינות, הפרדת מצבי Empty וסדר רכיבי חץ RTL, הבחנה בין SC 2.4.7 ו-2.4.11, רוחב חלוניות שווה ונתונים/פעולות תואמים, כיווניות ובידוד במרקאפ, התאמת figure source/projection, rebuild דטרמיניסטי. התרגולים המקוריים וה-projection של practice בכל ארבע היחידות זהים בדיוק לקודמים, כולל M03-F1/F2 שאומתו על ידי 06; שאר sections והמחשות שלא הושפעו הושוו. Manifest hashes עודכנו ו-review.md בכל יחידה כולל רשימת בדיקות. כל tree תואם מקומי, עדכוני ref לא כפויים ו-PR metadata אומתו. 66 בדיקות מקוריות והדלתא של 06 נשמרו ללא הרצה חוזרת; שעות 35 (10/17/8), 12 יעדים/שיעורים/תרגולים, CF, מקורות וסילבוס נשמרו. אין שינוי אתר, merge או פרסום. לא נבדק בפועל בדפדפן: גאומטריית החלוניות והחצים, keyboard, AT/native zoom, Figma, יעד ולומד. חלונית 220 היא המחשה מבוקרת בלבד, לא הוכחת WCAG.

העברה: 15 מאמת QA-0046–0050 בלבד מול heads העליונים; 06 כבר אימת F1/F2 ואין לחזור על ביקורתו. 09 משתמש רק בארבעת ה-heads החדשים לשילוב מבודד לאחר אימות דלתא, שומר על Calm & Playful ועל M01/M02 והתקדמות, לא מפרסם. 10 בודק את הדלתאות המושפעות בדפדפן/RTL, keyboard ו-Figma ככל שניתן ובהתאם לראיות. 00 מאשר פרסום בנפרד. אין מחקר, כיול או בדיקות חוזרות.
