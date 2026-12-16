# CLOUD-25 — העברה ל-07/08/09: התאמת D25 לשמירה והתקדמות
2026-12-16 | Workstream 12 | תכנון בלבד; לא אישור פיתוח או שחרור
מקור מוצר: [D25 / PEX01–08](../product-progress-experience-proposal.md), [PROD-02](PROD-02-progress-experience.md). דוח ראיות וארכיטקטורה: [CLOUD-25 — בדיקת התאמה](../cloud/CLOUD-25-D25-compatibility.md).
 
## מצב הניסוי
**אין חסם שמעיד על צורך בהחלפת Firebase Spark.** התשתית שנבדקה מתאימה לשמירה מבודדת לפי חשבון, גרסה, revision ופעולה ייחודית; עם זאת החוזה עובד כיום רק עם שתי פעילויות דמה בגרסה 1. [CLOUD-24 results](https://github.com/Liyanok/design-academy/blob/06714d1e29937efa2816f17edf2fd06f697376ee/docs/cloud/CLOUD-24-integration-results.md): 10/10 local, 5/5 hosted מדווחים, [GitHub CI](https://github.com/Liyanok/design-academy/actions/runs/49653666064) success. אין resume pointer, ענן להישגים/משוב/כשירות/יעד, היסטוריה רב-גרסתית או domain הרשאות ייצור. אתר הדוגמה המקומי כבר מכיל רכיבים/selectors לשימוש חוזר, אך ProgressV2 וה-evidence שלו מסומנים demo בלבד. לא לשייך בדיקות POC קודמות למעבדה כאילו כבר שולבו.

## 07 — אפיון: שאלות ותוצר
החלטת D25 נשמרת; אין פתיחה מחדש של כיוון מוצר או הוספת FR. צור delta/acceptance matrix ממוקדת, בסנכרון עם 04/05/06.
- **מהו "המשך"?** הבחנה בין המלצה מחושבת (תיקון/חזרה קריטיים מתועדים, פתוח תקף, ליבה זמינה לפי כללים) ובין מקום אחרון שנשמר. להגדיר אם מספיק resume ברמת פעילות או נדרש subsection; מה קורה כאשר הגרסה או הנתיב אינם תקפים. המתנה למשוב אינה חוסמת עבודה עצמאית.
- **התקדמות:** יחידת ספירה אחת של ליבה מפורסמת בגרסה הנוכחית, יחסי פעילות/שיעור/יחידה/מודול (אין ספירה כפולה), גרסה/שינוי מכנה, 0 זמינות ו-unknown (לא 0%), repeat/undo, היסטוריה והכרה קודמת. לא להפוך קטלוג תכנון לכמות פעילות.
- **מידע מינימלי:** מתי משתמש נחשב חדש (read תקין/התחלה מפורשת), חזרה/שגיאה, שם משתמש רק אם זמין ובטוח; איזה feedback state/source ואיזה competency evidence/support מותר לשמור ולהציג. תנאי ההכרה מגיעים מ-04/06, לא מהתשתית. יעד ידני אופציונלי מספיק; cloud field רק אם נחוץ וללא טקסט רגיש. ללא gamification ענישתי/ציונים חדשים/חסם משוב.
- להגדיר הפרדה בין private progress, reported feedback, authoritative assessment, recognition; האם יש צורך אמיתי בשיתוף וקונטקסט חונכת ומהו היקפו. עד החלטה — no verified outcome writes ואין מעבר לנתוני אמת.
- תוצר: כללים ממוספרים ותרחישי acceptance, שאלות שנותרו ל-04/06/00, ללא שינוי סילבוס או שערים. 12 מציע contract רק לאחר התיאום.

## 08 — עיצוב: מה אפשר לעצב עכשיו
אפשר להציג wireframes ו-prototype בנתוני דמה בלבד, ללא המתנה לחיבור ענן. שמור על D25/PROD-01, סגול המותג המאושר, RTL, dark/light, רכיבים/טוקנים מאושרים. לא לטעון בשם/הישג/שמירה שלא קיימים.
| מצב | מסך/רכיב והנחיות |
|---|---|
| אורח/התחלה מאומתת/חוזר | ראשי עם פעולה אחת ברורה, מה/למה/תוצר/יחידה, מיקום במסע; חלופה למסלול, אין שימוש בשם דמיוני כאילו לומד אותנטי |
| נתונים חסרים, טרם נטענו, snapshot ישן, offline, כשל והרשאה | מדובר במצבים שונים: אין 0% כשלא ידוע, last verified מסומן, fallback ידני; אין פרטי משתמש קודם |
| פעולה pending, אושרה, conflict, discard | confirmation רק לאחר שרת, retry לא יוצר כפילות, אזהרה לאובדן draft אחרי סגירה, ביטול מפורש, next לאחר אישור |
| מסלול/יחידה/שיעור | n/N ליבה מפורסמת/גרסה; מצב קיים/היסטורי/מתוכנן, קישור/סטטוס ברור; מודול נוכחי מודגש, אין תרשים KPI מיותר |
| feedback/competency/recognition | שלושה ממדים נפרדים, valid source, לא הוערך/לא נדרש/ממתין/נדרש תיקון; הכרה מותנית בראיה, לא גביע לכל כפתור; מצב היסטורי/תיקון |
| יעד/חזרה | אופציונלי, שינוי/דילוג בלי קנס, יעד קונקרטי מבוסס תוצר והמשך מתוך חומר קיים |
בדוק מקלדת, screen-reader announcements, צבע+טקסט, reduced motion, reflow, תאימות mobile; הצג את כל המצבים לא רק happy path. התאם ל-07/04/06 לפני freeze. אין כאן דרישה ל-UI נפרד לחשבונות ייצור או עיצוב חדש של המעבדה.

## 09 — פיתוח: reuse והיתכנות, לא merge
- בסיס: [lab 9e0314b](https://github.com/Liyanok/design-academy/tree/9e0314b09e17e481611196b250197b48973eb1ad/site) נפרד מ-dev; בדוק פער מול head dev העדכני (71dd2fc4 Rubik בעת סקירה) ולאחד רק לאחר שערי 08/10/00. אין שינוי live מכוח מסמך זה.
- לשמר CloudSession/CloudPort transaction/revision/idempotency, read-back, unknown/pending/error/conflict. כרגע keys L1/L2 וה-allowlist לגרסה 1 קשיחים; החלפה של fixture contract במודל manifest+activity/version היא הרחבה שיש לתכנן ולבדוק, לא רק החלפת UI.
- שימוש חוזר ב-catalog/learning-plan/learning-index, JourneyPanel, model-v2, journey, learning-evidence, GoalPanel, BackupPanel; הפרד selectors עסקיים טהורים מפרטי אחסון, לא לחבר local demo storage לענן אוטומטית. קרא את [מטריצת הפערים ושמות השדות המוצעים](../cloud/CLOUD-25-D25-compatibility.md). אל תשמור counters/אחוזים בכל רמה, חשב rollups מתוך מקור אחד. הצעת MVP: current core read model + next, ואז domains לפי כללים ואישור; יעד ידני/חזרה קיימת קודם, ללא שירותי תשלום.
- QA תשתית: catalog metadata סמכותי, version/ID validation, rules לכל דומיין, איסור learner verified competency, mentor assigned read בלבד אם אושר, account switch, operation replay, offline/revocation, read-back, restore preview והפרדה ציבורית. עצור אם שינוי schema מחייב החלטה מקצועית/פרטיות/תקציב. אין כתיבת אמת, פתיחת grants, שינוי כללים בפועל, reset, deployment או שדרוג Spark.
- תוצר: feasibility map (רכיב קיים/התאמה/חסר), סדר עבודה ו-test plan קצרים + סטטוס תלות; 10 יבדוק עצמאית. שלב implementation רק לאחר אישור הממשקים/עיצוב.

## סביבת סקירה וקישורים
[אתר ההדגמה הציבורי](https://liyanok.github.io/design-academy/) הוא אתר קיים ללא Firebase, אינו D25; [גרסת dev עם Rubik 71dd2fc4 נפרסה בהצלחה לפי CI 49829147020](https://github.com/Liyanok/design-academy/actions/runs/49829147020), ללא אימות ויזואלי עצמאי בסקירה זו. אין תצוגה ציבורית של cloud lab; hosted מוגבל במכוון ל-localhost dev POC, build רגיל אינו כולל lab. [הוראות ריצה וקוד](https://github.com/Liyanok/design-academy/blob/9e0314b09e17e481611196b250197b48973eb1ad/site/CLOUD-LAB.md). במחשב מקומי לאחר checkout של branch המדויק, תחת site: npm ci; npm run build:cloud-lab; npm run preview:cloud-lab; פתח http://127.0.0.1:4174/cloud-lab.html?mode=mock. חשבונות דמיוניים מה-UI בלבד; אין חיבור Firebase או נתוני אמת. localhost אינו URL לשיתוף. לא להריץ hosted test מחדש — baseline השתנה ב-CLOUD-24; לאפשר רק mock. אם נדרש URL משותף, 09/00 ישקלו נפרד mock-only ללא cloud config/auth/נתוני אמת (לא מאושר/מפורסם כעת).

## Definition of ready (לפיתוח עתידי; לא שער פיילוט חדש)
1. 07/04/06 מאשרים משמעות next/resume, שיטת ספירה/גרסאות/ראיות/הכרה, פרטיות, היקף מינימלי.
2. 08 מראה את מצבי D25 והחסרים בניסוי, 09 מעריך reuse ו-contract; QA 10 מגדיר כללי בדיקה ואבטחה.
3. 12 מציע מודל versioned בפועל ומדיניות שמירה/recovery, 00 שומר החלטות ייצור בנפרד. Spark בלבד, no paid backup/PITR/TTL, מדידה ידנית, החלטה אם/כיצד לאפשר export ושחזור לפני אמת.
4. לא לשנות אתר/ארכיטקטורה או לשחרר עד תהליך ההחלטה המתאים, לא להוסיף דרישה או לעכב הפיילוט העצמאי. אין שער מסלול חדש.
