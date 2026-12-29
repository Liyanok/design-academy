# M02-U03 — מסירת מחבר וראיות

2026-12-29 | חבילה C · 05 | בסיס 9f107f7000cd0d0299c1a29b9522271e1cd6a2e5 · ready_for_review (author static scope)

בסיס סמכות: SRC-M02 §5,7,8; curriculum-detail M02; LEARN-M01, LEARN-03, D27; lesson-base ותבניות A/B. AI-EFF-01: שימוש בעדויות מקור קיימות, ללא מחקר נוסף או שינוי סילבוס. יעד UI-06, UI-11, AX-08, CF4. טיוטת Skill למידה נבחנה כהנחיה בלבד, לא הופעלה; נתוני מכסה not_available.

## מקורות וחלופות
| שיעור | מקור | לוקייטור ממוקד | חלופה / גשר |
|---|---|---|---|
| L01 | R039 https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma | Choose an auto layout flow: horizontal/vertical; How to add auto layout as refresh | nesting; hierarchy of frames, directions, RTL actual inspection |
| L02 | R039 https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma | Use hug contents, fill container, and fixed sizing | sizing; parent/child size choices |
| L02 | R209 https://help.figma.com/hc/en-us/articles/360039957734-Apply-constraints-to-define-how-layers-resize | Horizontal/Vertical constraints; Apply constraints | constraints; plain frame experiment |
| L03 | R210 https://help.figma.com/hc/en-us/articles/18894664907287-Create-a-responsive-card-with-auto-layout-and-constraints | Add auto layout to album art and metadata; Apply minimum and maximum dimensions | responsive; A/B/C and overflow |



ראיות המקורות מ-23.12 נשמרו; לא נפתחה סקירת מקור מחדש. כל ההמחשות HTML/CSS מקוריות, נתוני דמה בלבד, אין נכסי צד שלישי או צילומי Figma/אתר. החומר החיצוני הוא קישור, לא שעת לימוד נוספת.



## קריטריונים לראיה (לחונכת, לא ציון)
| פעילות | מה מבקשים | ראיה |
|---|---|---|
| A01 | קינון, כיוון, קשרים ועריכות | עץ שכבות; הוספה/הסרה; ריווח וסדר RTL |
| A02 | חיזוי Hug/Fill/Fixed, constraints בהורה רגיל | טבלת בחירה ורוחבים, כשל/תיקון, עיגון בקצה |
| A03 (CF4) | מסך עצמאי עריך וגמיש, שלושה מצבים | A רחב, B צר, C צר/ארוך; ללא חפיפה וקיטום לא מתוכננים; תיקון ותיעוד סיוע |



A01 מודרך, A02 חלקי, A03 תרחיש חדש עצמאי לפני AI/חונכת. המשוב סגור כברירת מחדל, מבוסס דוגמה נפרדת והצעת תיקון. הצ׳קליסט לפני ניסיון אינו מדידה. אפשר ביקורת לאחר ניסיון לפי LM05 ו-LM06 ללא מידע רגיש; יש להבחין בין תוצר עצמאי, סיוע וחוסר ראיה. אין שאלון חובה, זמן גלוי, ציון או מסירה.

## תקציב פנימי בלבד

3h למידה, 7h תרגול, 2h משוב = 12h. 60/60/60 דקות לימוד; תרגול 100/130/190; משוב 30/35/55. הקצאה משוערת, לא זמן מדוד; מקור או חלופה בתוך התקציב.

## QA מחבר והמשך

- PASS: 117 assertions, qa-static.py: ניתוב עוגנים וקבצים, מזהים, RTL, תוויות, ארבע המחשות ותיאורים, משובים סגורים, rebuild זהה, מבנה שיעור/תרגול.

- PASS: 48 בדיקות אירועים ומצבים (24 במקור + 24 בתוצר HTML) ב-Node עם mock DOM: הוספה/הסרה, תוכן, רוחב, הצמדה, A/B/C וקיטום מכוון. בדיקה של לוגיקה והקצאת ערכי CSS בלבד; לא מדידת חפיפה או רינדור.

- Figma: נבדקה גישת connector (מספר workspaces; לא הוגדר קובץ אימות עריך). לא הוקם קובץ בצוות לא מוגדר ולא נערכו קבצים קיימים. ההוראות לפי R039/R209/R210 ומקטעים שאומתו ב-03; הוראות UI3 בפועל, resize/RTL/קיטום בקובץ Figma והעברה ללומד not_checked. הדגם העריך הוא HTML מקומי, לא קובץ Figma. בדיקה זו נשארת דרישה לפני שילוב; אין הוכחת CF4 מהדגם.

- NOT_CHECKED: רינדור Chromium בפועל (launcher קיים, binary חסר; ניסיון הפעלה נכשל), reflow/zoom/מקלדת/AT, גישת יעד, הבנה/זמן אמפירי. אין הצהרת נגישות או אישור פרסום.

- 06 ו-15: ביקורת מרוכזת על CF4, הדרגתיות, בהירות ושימושיות השוואות. 10: בדיקה מדויקת של RTL, רוחבי תצוגה, קישורים ועזרים פתוחים; אימות פעולות Figma במושב מורשה, כולל שלושת מצבי U03; 03 רק דלתת מקור ממשית. 09 שילוב רק באישור 00. אין merge/release.

מודל המשך: GPT-6.2 Sol medium לביקורת פדגוגית/חזותית; low/הרצה דטרמיניסטית ל-QA טכני, medium אם נדרש תיקון עיצוב או UI.
