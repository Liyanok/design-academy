# M03-U04 — ראיות ותכנון פנימי

מתקן טופס בשני כיוונים ומפריד ראיה חזותית ממפרט ובדיקת מימוש. קדם M03-U02/U03; CF3–4; ל/ת/מ 2/4/2 = 8 שעות (לא זמן לומד). מקטעים ומיקום: בכל שיעור ״ללמוד מהמקור״, החלופה מחליפה קריאה בלבד והגשר לשני הנתיבים. תרגול 1 מודרך, 2 חלקי, 3 ניסיון עצמאי לפני משוב מותאם, שימור גרסה ראשונה וסימון סיוע. הקריטריונים והראיות מפורטים בצ׳קליסט בכל פעילות; תרגול אינו אישור כשירות. כל המסכים מקומיים מקוריים, המקורות קישורים בלבד. Figma, AT, רשת יעד, רישוי גישה בפועל ותוצאות לומד לא נבדקו. אין מפתחות חיים או מידע אישי.

## עקיבות שיעורים וראיות

| ID | מקורות SRC-M03 (מקטעים מדויקים בשיעור) | ראיה נצפית |
|---|---|---|
| M03-U04-L01 / A01 | R148, R155, R153 | Audit כותרות/alt/label/contrast ומיון ראיות |
| M03-U04-L02 / A02 | R153, R289 | סדר מקלדת/name/role/state/target ומפרט |
| M03-U04-L03 / A03 | R025, R026, R290 | RTL/LTR באותה משמעות, כלל שעה ושגיאה/תיקון, סדר קריאה ו-Tab/Shift+Tab מסומן, name/role/state, Modal אם רלוונטי, מצב צר + מטריצת actual/expected/not_checked |

אין להציג מפתחות אבחון פרטיים באתר. בדיקות עצמאיות וראיות לומד נשארות לפי D27. מקור SRC-M03 הוא הסמכות; לא בוצעה פתיחה מחדש של מקורות או כיול. הכותרות והתרגולים מכסים שלושה עוגנים בסילבוס.

## Author QA — 2027-01-01

18 static assertions PASS (lxml, Pandoc, deterministic rebuild):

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
- keyboard demo form label/button/status
- mixed direction bdi markup

Visual examples reviewed at source level; actual browser geometry/keyboard not_checked: Playwright installed but browser executable missing (Chromium wrapper points to absent binary). Figma editor, native AT, target device and learner outcome not_checked. Local demo has no data transmission. 06/15 independent reviews and 10 actual browser/Figma validation remain.

## 2027-01-01 — M03-F2 (06 delta)

A03 בלבד: RTL/LTR באותה משמעות, כלל שעה ושגיאה/תיקון, סדר קריאה ו-Tab/Shift+Tab מסומן, name/role/state, Modal אם רלוונטי, מצב צר + מטריצת actual/expected/not_checked. בדיקת מקור ותצוגת HTML ממוקדת עברה: הנחיה וקריטריונים מופיעים בתצוגה; A01/A02, רפלקציה, שיעורים ומילון לא השתנו; פרטי המשוב סגורים; הפקה חוזרת דטרמיניסטית. ראיות 05 הקודמות נשמרו ולא הורצו מחדש. Figma/דפדפן/AT ולומד לא נבדקו. אימות מקצועי של 06 עדיין נדרש.

## 2027-01-01 — QA-R17 targeted pedagogical delta

QA-0046, QA-0049, QA-0050: source/projection only; 14 focused static checks PASS:

- practice source bytes unchanged (06)
- all unaffected projected sections unchanged
- unaffected illustration source unchanged
- L01 shared WCAG 2.2 ברמה AA הוא יעד הפרויקט
- L02 shared 2.4.7 AA
- L02 shared 2.4.11 AA
- L02 shared הרכיב שמקבל מיקוד במקלדת אינו יכול להיות מוסתר כולו
- L03 shared סמל מידע, לוגו או ניגון אינם בהכרח משוקפים
- changed illustration 3 projection parity
- three equal narrow boxes
- same underlying data and input
- same Save Back controls, wrap fixed
- bidi isolated without manual reversal
- deterministic projection

Prior evidence retained; no general review/research or repeated prior QA. Practice source and projection unchanged (06 F1/F2 retained). Actual browser layout, keyboard, Figma, AT and learner outcomes not_checked. 15 verifies affected delta only; 10 verifies actual rendering.
