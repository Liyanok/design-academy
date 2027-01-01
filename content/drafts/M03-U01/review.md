# M03-U01 — ראיות ותכנון פנימי

בוחר רכיב לפי משימה ובונה רכיב רב-פעמי עריך עם מצבים ונימוק. קדם M02-U03; CF4; ל/ת/מ 3/4/2 = 9 שעות (לא זמן לומד). מקטעים ומיקום: בכל שיעור ״ללמוד מהמקור״, החלופה מחליפה קריאה בלבד והגשר לשני הנתיבים. תרגול 1 מודרך, 2 חלקי, 3 ניסיון עצמאי לפני משוב מותאם, שימור גרסה ראשונה וסימון סיוע. הקריטריונים והראיות מפורטים בצ׳קליסט בכל פעילות; תרגול אינו אישור כשירות. כל המסכים מקומיים מקוריים, המקורות קישורים בלבד. Figma, AT, רשת יעד, רישוי גישה בפועל ותוצאות לומד לא נבדקו. אין מפתחות חיים או מידע אישי.

## עקיבות שיעורים וראיות

| ID | מקורות SRC-M03 (מקטעים מדויקים בשיעור) | ראיה נצפית |
|---|---|---|
| M03-U01-L01 / A01 | R180 | מסך פעולות + נימוק button/link ועדיפות |
| M03-U01-L02 / A02 | G1a, G1b, G1c, R181 | ארבעה סוגי קלט + מצב בחירה |
| M03-U01-L03 / A03 | R211, R213 | Component set עריך עם State, שני Instances של אותו Variant, שינוי מקור ו-override, מעבר Variant באותו Instance ללא Detach; expected/not_checked בהיעדר עורך |

אין להציג מפתחות אבחון פרטיים באתר. בדיקות עצמאיות וראיות לומד נשארות לפי D27. מקור SRC-M03 הוא הסמכות; לא בוצעה פתיחה מחדש של מקורות או כיול. הכותרות והתרגולים מכסים שלושה עוגנים בסילבוס.

## Author QA — 2027-01-01

16 static assertions PASS (lxml, Pandoc, deterministic rebuild):

- 12/3 structure
- 3 visual figures
- unique IDs
- local anchors
- language and direction
- feedback closed
- 12 practice visual pairs in aggregate
- three semantic checklists
- no missing label targets
- nav labels
- sources and bridges
- independence/help
- viewport CSS
- no external loaded assets
- deterministic build
- match figure text/source IDs

Visual examples reviewed at source level; actual browser geometry/keyboard not_checked: Playwright installed but browser executable missing (Chromium wrapper points to absent binary). Figma editor, native AT, target device and learner outcome not_checked. Local demo has no data transmission. 06/15 independent reviews and 10 actual browser/Figma validation remain.

## 2027-01-01 — M03-F1 (06 delta)

A03 בלבד: Component set עריך עם State, שני Instances של אותו Variant, שינוי מקור ו-override, מעבר Variant באותו Instance ללא Detach; expected/not_checked בהיעדר עורך. בדיקת מקור ותצוגת HTML ממוקדת עברה: הנחיה וקריטריונים מופיעים בתצוגה; A01/A02, רפלקציה, שיעורים ומילון לא השתנו; פרטי המשוב סגורים; הפקה חוזרת דטרמיניסטית. ראיות 05 הקודמות נשמרו ולא הורצו מחדש. Figma/דפדפן/AT ולומד לא נבדקו. אימות מקצועי של 06 עדיין נדרש.

## 2027-01-01 — QA-R17 targeted pedagogical delta

QA-0046: source/projection only; 7 focused static checks PASS:

- practice source bytes unchanged (06)
- all unaffected projected sections unchanged
- unaffected illustration source unchanged
- L01 shared כפתור (Button) מפעיל פעולה
- L01 shared קישור (Link) מוביל ליעד
- L02 shared Switch יכול לשמש הפעלה/כיבוי
- deterministic projection

Prior evidence retained; no general review/research or repeated prior QA. Practice source and projection unchanged (06 F1/F2 retained). Actual browser layout, keyboard, Figma, AT and learner outcomes not_checked. 15 verifies affected delta only; 10 verifies actual rendering.
