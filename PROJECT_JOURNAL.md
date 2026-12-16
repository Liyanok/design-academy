# Design Academy — יומן תהליך הפרויקט

**גרסה:** 0.3 | **נוצר ועודכן:** 2026-12-08 | **שלב:** גילוי, תכנון והקמת תשתית ידע

**ייעוד:** תיעוד מתמשך של בניית מוצר למידה והכשרה מקצועית למעצבי UX/UI ומעצבי מוצר מתחילים, בשיתוף אדם וכלי AI. המסמך מיועד לשמש בסיס לקייס סטאדי, מצגת לימודית, רטרוספקטיבה והפקת לקחים. הוא אינו תחליף ליומן ההחלטות או לתוכנית העבודה.

**כלל פרסום:** תיעוד אזרחי וכללי בלבד. אין להכניס מידע פנים־ארגוני, פרטים מזהים של לומדים, נתוני שימוש אישיים, צילומי מסך פרטיים או חומר שאינו מאושר לפרסום. יש לבדוק שוב את כל החומרים לפני פרסום חיצוני.

## 1. נקודת המוצא

- **הצורך:** להכשיר מעצב מתחיל ללא ניסיון ב־UX/UI, בעל רקע בסיסי בעיצוב גרפי.
- **הבעיה:** כיצד לבנות הכשרה מקצועית, הדרגתית ועצמאית ככל האפשר, תוך צמצום התלות בזמן החונכות, כך שתתאים גם ללומדים נוספים בעתיד?
- **קהל היעד הראשוני:** מתחילים בעברית, עם שילוב מושגים מקצועיים באנגלית; דגש על עיצוב מוצר, פתרון בעיות ומערכות מורכבות.
- **אילוצים:** תכנים ודוגמאות ציבוריים או דמיוניים בלבד; העדפת מקורות ותשתיות חינמיים; אין תלות בשירותים בתשלום ללא אישור; האתר מיועד לסביבת אינטרנט אזרחית.
- **כיוון המוצר:** אתר למידה עצמאי בעברית וב־RTL, עם תכנים, תרגילים ומשובים. אין עדיין מוצר בנוי או תוצאות למידה בפועל.

## 2. יומן כרונולוגי

הרישומים הראשונים משחזרים את השיחות שהתקיימו ב־8 בדצמבר 2026. הסדר להלן הוא סדר התפתחות הרעיונות; שעות מדויקות לא תועדו.

### J001 — הגדרת הצורך בהכשרה
- **תאריך:** 2026-12-08
- **שאלה מנחה:** מה צריך ללמוד מעצב מתחיל כדי להפוך למעצב מוצר ולא רק למפעיל כלי עיצוב?
- **מה נעשה:** הוצעה תוכנית ראשונית בת שישה שבועות, הכוללת יסודות UX, יסודות UI, Figma, מחקר ואפיון, Design Systems, מערכות מורכבות, תרגול ופרויקט מסכם. הוצעו גם קריטריונים להערכה וצ'קליסט מיומנויות.
- **חלופות ודגשים:** הכשרה שממוקדת בכלים לעומת הכשרה שממוקדת בחשיבה, הבנת משתמשים ופתרון בעיות.
- **החלטה / סטטוס:** כיוון מקצועי של חשיבה ופתרון בעיות אומץ בהנחיות הפרויקט. משך ששת השבועות, חלוקת הזמן ומשקלי ההערכה הם הצעות בלבד.
- **תובנה ראשונית:** רקע גרפי עשוי לסייע בלמידת UI, אך אינו מעיד כשלעצמו על שליטה ב־UX, מחקר או תכנון אינטראקציות. יש לבדוק את רמת הפתיחה במקום להניח אותה.
- **ראיות ותוצרים:** שיחת 00; טיוטת `docs/curriculum.md` בתשתית המקומית. מקורות הלימוד שהוצעו עדיין דורשים אימות מסודר.
- **המשך:** לקבוע יעדי למידה מדידים, לבדוק רמת פתיחה ולהגדיר משך הכשרה ריאלי.

### J002 — בחירת אופן ההנגשה
- **תאריך:** 2026-12-08
- **שאלה מנחה:** האם להנגיש את ההכשרה במסמך או כמוצר למידה?
- **חלופות:** Word/PDF, גיליון מעקב, Figma, מערכת ניהול ידע ואתר ייעודי.
- **שיקולים:** נוחות הקריאה, למידה עצמאית, תרגול אינטראקטיבי, מעקב התקדמות, תחזוקה ושימוש חוזר מול עלות ומורכבות הקמה.
- **החלטה / סטטוס:** נבחר כיוון של אתר למידה ייעודי. תכולת ה־MVP טרם אושרה. מסמך זמני לתחילת הלמידה הוצע כחלופה משלימה, לא כתחליף מחייב.
- **תובנה ראשונית:** המעבר ממסמך למוצר משנה את סוג הבעיה: יש להגדיר גם חוויית למידה, ניווט, נגישות, משוב ותחזוקת תוכן.
- **ראיות ותוצרים:** השוואת החלופות והמחשות של דשבורד ועמוד שיעור בשיחת 00; אלה המחשות רעיוניות, לא עיצובים מאושרים.
- **המשך:** לאפיין חוויית למידה מינימלית ולהעריך עלות תחזוקה אמיתית.

### J003 — הגדרת גבולות המוצר והתשתית
- **תאריך:** 2026-12-08
- **מה נעשה:** הוגדר שהאתר יעסוק בחומר מקצועי כללי בלבד. נשקלו פתרונות אחסון חינמיים, ובהם GitHub Pages. הוצע אתר סטטי, עם שמירת התקדמות מקומית ואפשרות ייצוא וייבוא.
- **החלטה / סטטוס:** הפרדת התוכן הכללי מכל מידע לא ציבורי והעדפת פתרונות ללא תשלום הן דרישות. GitHub Pages, אתר סטטי, שמירה מקומית ומבנה פיצ'רים הם הצעות טכניות בלבד.
- **פשרות וסיכונים:** אתר סטטי עשוי לפשט תחזוקה ועלויות, אך שמירה מקומית אינה מספקת סנכרון בין מכשירים או מעקב מרחוק. יש לבדוק את תנאי האחסון והפרסום העדכניים לפני החלטה.
- **תובנה ראשונית:** אין צורך לבנות מערכת משתמשים או שרת לפני שמוודאים שהם נחוצים למטרות הלמידה.
- **ראיות ותוצרים:** שיחת 00; טיוטת `docs/requirements.md`.
- **המשך:** לברר דרישות מעקב, פרטיות, אחסון ונגישות ולבחור תשתית בהתאם.

### J004 — הקמת תשתית תיעוד מוקדמת
- **תאריך:** 2026-12-08
- **מה השתנה:** בתחילה הוצע לדחות את הקמת הריפו עד לגיבוש התכנים. מובילת הפרויקט העלתה את הצורך לשמור החלטות כבר עכשיו; בעקבות זאת שונה סדר העבודה והוחלט להקים ריפו מוקדם.
- **החלטה / סטטוס:** נבחר GitHub כמקור האמת העתידי. הריפו הוקם על ידי מובילת הפרויקט: https://github.com/Liyanok/design-academy. חיבור ה־AI לריפו טרם הצליח; לא אומתו הרשאות, תוכן הריפו או מצב הפרסום.
- **מה נעשה בפועל:** הוכנה מקומית חבילת תשתית `design-academy-starter.zip`, הכוללת README, הנחיות AI, יומן החלטות, סטטוס ומסמכי דרישות, סילבוס, מתודולוגיה, מקורות, עיצוב ומפת דרכים.
- **תובנה ראשונית:** תיעוד מוקדם מאפשר לשמר את הסיבות להחלטות ולצמצם תלות בזיכרון השיחות; הוא שימושי עוד לפני כתיבת קוד.
- **ראיות ותוצרים:** שיחת 00 וחבילת התשתית המקומית. אין ראיה שהקבצים הועלו לריפו.
- **המשך:** לחבר את GitHub, לסנכרן מסמכים בלי לדרוס תוכן קיים ולעדכן את הסטטוס.

### J005 — ארגון העבודה עם AI
- **תאריך:** 2026-12-08
- **חלופות:** שיחה חדשה בכל יום לעומת שיחות לפי נושאים; הנחיות חוזרות בכל שיחה לעומת הנחיות משותפות לפרויקט.
- **החלטה / סטטוס:** עבודה לפי נושאים. הוגדרו הנחיות פרויקט בנושאי מקצועיות, מקורות, הבחנה בין הצעות להחלטות, איכות, נגישות והפרדת תוכן מהקוד.
- **תובנה ראשונית:** שיחות לפי נושאים מקלות על ניווט, אך אינן תחליף למסמכים משותפים ועדכניים. ההמשכיות בין שיחות אינה מובטחת במלואה.
- **ראיות ותוצרים:** שיחת 00 והנחיות Design Academy.
- **המשך:** לשייך כל תוצר לשיחת הנושא ולתעד את השינויים המשמעותיים במסמכי הפרויקט.

### J006 — העברת המחקר על Skills ובסיס ידע לתחילת התהליך
- **תאריך:** 2026-12-08
- **מה השתנה:** סדר העבודה המקורי הציב את הסילבוס לפני פיתוח הנחיות מקצועיות. מובילת הפרויקט הציעה להתחיל בבסיס הידע וב־Skills כדי שישפיעו על ההחלטות הבאות.
- **החלטה / סטטוס:** נבחר להתחיל במחקר ובהגדרת המבנה של Skills ובסיס הידע, לפני כתיבת ה־Skills עצמם ולפני סגירת הסילבוס. טרם נבחרו Skills סופיים או מקורות מחייבים.
- **שאלות לבדיקה:** מה כבר קיים, מה דורש התאמה, מה צריך לבנות בעצמנו, כיצד מבדילים בין ידע מקצועי להוראות ביצוע, ואיך בודקים ומתחזקים אותם לאורך זמן.
- **תובנה ראשונית:** Skill אינו תחליף למקור מקצועי. יש לבחון אם הוראות העבודה באמת משפרות תוצרים ולא להוסיף מורכבות לשמה.
- **ראיות ותוצרים:** שיחת 00; הודעת הפתיחה לשיחת 01 — Skills ובסיס ידע מקצועי.
- **המשך:** מחקר מקצועי, השוואת חלופות ותיעוד המלצות לפני כתיבת קבצים קבועים.

### J007 — תיעוד הפרויקט כבסיס ללמידה רפלקטיבית
- **תאריך:** 2026-12-08
- **מה נעשה:** מובילת הפרויקט ביקשה לתעד את תהליך העבודה כדי שניתן יהיה להפיק ממנו מצגת לימודית, קייס סטאדי ומסקנות. נוצר יומן התהליך הנוכחי.
- **החלטה / סטטוס:** עצם התיעוד המתמשך נדרש. פורמט Markdown, שם הקובץ ומבנה הרישומים הם בחירות עבודה מוצעות של העוזר.
- **תובנה ראשונית:** קייס סטאדי אמין צריך להראות את הדרך, כולל שינויים, טעויות, אי־ודאות ותוצאות בפועל; לא רק את התוצר הסופי.
- **ראיות ותוצרים:** שיחת 00; `PROJECT_JOURNAL.md` גרסה 0.1.
- **המשך:** לעדכן לאחר אבני דרך, החלטות משמעותיות, בדיקות ומשובים. להימנע מהצגת השערות כתוצאות.

### J008 — מעבר לעבודה איטרטיבית ומסלולים מקבילים
- **תאריך:** 2026-12-08
- **שלב / שיחת מקור:** 00 — ניהול הפרויקט וקבלת החלטות.
- **שאלה או צורך:** האם להמתין להשלמת ה־Skills ובסיס הידע לפני קידום יתר חלקי הפרויקט, כאשר יש צורך להתחיל בהכשרה בהקדם?
- **חלופות והנימוקים:** עבודה סדרתית מלאה לעומת מסלולים מקבילים עם תלויות ברורות. עבודה סדרתית עשויה לצמצם שינויי כיוון, אך מעכבת למידה מעשית ומשוב; עבודה איטרטיבית מאפשרת לבדוק הנחות מוקדם, בתנאי שמסנכרנים החלטות ונמנעים מעבודה מוקדמת על פתרונות לא מבוססים.
- **החלטה / סטטוס:** שיטת העבודה האיטרטיבית אושרה. ארבעה מסלולים: תשתית מקצועית; פיתוח ההכשרה; פיתוח מוצר הלמידה; ניהול, תיעוד ובקרת איכות. אפשר להתחיל בסילבוס ראשוני, מחקר מקורות, מתודולוגיה ואפיון צרכים במקביל למחקר על ה־Skills. עיצוב מפורט ופיתוח האתר יישענו על אפיון ותוכן ראשוני; כתיבת שיעורים ותרגילים תישען על מטרות למידה ותבניות מתאימות.
- **מחזור ראשון:** גיבוש בסיס ידע מינימלי רלוונטי, סילבוס ראשוני ותבנית שיעור; יצירת יחידת לימוד מלאה כ־MVP; הנגשה ראשונית (גם ללא אתר מלא), בדיקה עם לומד, איסוף משוב ושיפור הידע, התוכן והמוצר. אין צורך להמתין לאתר כדי להתחיל ללמוד.
- **תפקיד האדם וה־AI:** ה־AI הציע חלופות ותלויות; מובילת הפרויקט אישרה את הכיוון וביקשה פרומפט פתיחה לכל שיחת נושא שיגדיר את גבולותיה ותוצריה.
- **ראיות ותוצרים:** שיחת 00; פרומפטים לשיחות 02–11. שיחת 01 כבר נפתחה. אין עדיין תוצאות פיילוט או מדידה.
- **תובנה (השערה לבדיקה):** בדיקת יחידת לימוד אחת לפני הרחבת הקורס עשויה לצמצם עבודה חוזרת ולהפוך את ה־Skills לשימושיים יותר. טרם נמדדה השפעה.
- **המשך:** לפתוח את שיחות העבודה לפי הצורך; לסנכרן תוצרים והחלטות, לבחור יחידת פיילוט ולהגדיר קריטריונים להצלחה. GitHub עדיין אינו מחובר; הסנכרון לריפו לא בוצע.

### J009 — הגדרת ארכיטקטורת הידע
- **תאריך:** 2026-12-08
- **מה נעשה:** הוגדרו שבעה Skills, שמונה תחומי ידע ותשעה שיפורים לארכיטקטורה. המבנה מתועד ב-[docs/knowledge-architecture.md](docs/knowledge-architecture.md).
- **סטטוס:** המבנה אושר לפי תיעוד הדיון; מפת הידע, מאגר מקורות ראשוני ותקני מחקר נשמרו בריפו במסגרת DA-004–006; אימות ברמת טענה והתקנת Skills בפועל טרם בוצעו.
- **תובנה:** הפרדה בין הנחיות ביצוע לבין ידע ומקורות מאפשרת תחזוקה וביקורת.
- **המשך:** להתחיל מחקר עומק לפי התבניות המאושרות ולבחון את התוצרים באמצעות יחידת הפיילוט.

### J010 — חיבור הריפו ותשתית התיעוד הציבורית
- **תאריך:** 2026-12-08
- **מה נעשה:** אומתו גישה לריפו והרשאות קריאה וכתיבה. הריפו כלל README ראשוני בלבד. מובילת הפרויקט אישרה במפורש את היות הריפו ציבורי ואת העלאת התשתית.
- **החלטה:** GitHub משמש כמקור האמת; תוכן ציבורי וכללי בלבד. אין להכניס מידע פרטי גם לטיוטות ולהיסטוריית Git.
- **תפקיד האדם וה-AI:** המשתמשת חיברה את הריפו ואישרה פרסום התיעוד; ה-AI סקר את הקבצים והכין תשתית מסונכרנת, תוך הבחנה בין החלטות לטיוטות.
- **המשך:** לסיים אימות התוצרים משיחות הנושא, לבחור פיילוט ולתעד תוצאות אמיתיות. האתר עדיין אינו בנוי או מפורסם.
- **סנכרון מקביל:** במהלך העבודה נוסף לריפו commit עם 17 קובצי תשתית מקצועית (מפת ידע, מאגר מקורות, מדיניות ותבניות). ניסיון ראשון לעדכן את הענף נכשל לאחר שינוי מקביל; במקום לדרוס אותו, תשתית הניהול שולבה על בסיס הענף החדש. [החלטת DA-006](docs/decisions/DA-006-standards-and-research.md).

## 3. שאלות להערכת התהליך בהמשך

| שאלת הערכה | מדד או ראיה מוצעים | מצב נכון ליצירת היומן |
|---|---|---|
| האם הלומד רוכש מיומנויות מקצועיות? | תרגיל פתיחה ותרגיל מסכם דומים ברמת המורכבות; מחוון הערכה עקבי | טרם נמדד |
| האם הלמידה עצמאית יותר? | זמן חונכות, שאלות חוזרות, שיעורים שהושלמו עצמאית | טרם נמדד |
| האם האתר שימושי ונגיש? | בדיקות ביצוע משימות, ניווט מקלדת, RTL, ניגודיות ומשוב | טרם נבנה |
| האם התכנים מקצועיים ואמינים? | מקורות מאומתים, בדיקת מומחה ותיעוד תיקונים | טרם בוצעה בדיקה שיטתית |
| האם ה־Skills תורמים לאיכות? | השוואת דוגמאות לפני/אחרי לפי מחוון אחיד, זיהוי טעויות חוזרות | טרם נבנו |
| האם ניתן לתחזק ולהרחיב את המוצר? | זמן עדכון שיעור, עקביות התוכן, יכולת שימוש חוזר | טרם נמדד |
| כיצד AI השפיע על העבודה? | דוגמאות לתוצרים, תיקונים, טעויות, זמן עבודה ותפקיד האדם בקבלת החלטות | תיעוד איכותני ראשוני בלבד |

המדדים הם הצעות, לא יעדי הצלחה מאושרים. יש לקבוע נקודות בסיס, שיטת איסוף וקריטריוני הצלחה לפני המדידה. נתוני לומדים אישיים לא יישמרו ביומן; ניתן להיעזר בממצאים מצרפיים או אנונימיים שאושרו לשימוש. אין לייחס שינוי ל־AI בלבד ללא ראיות מתאימות.

## 4. מאגר ראיות לקייס סטאדי

בהמשך ניתן לצרף הפניות לקבצים מאושרים בלבד: גרסאות סילבוס, מפת מסע למידה, חלופות UX, Wireframes, עיצובים ופרוטוטייפים ציבוריים או דמיוניים, החלטות טכנולוגיות, תוצאות בדיקות, תוצרים לדוגמה שאינם מזהים לומדים, ולוג שינויים. בכל פריט יש לציין תאריך, גרסה, מה הוא מוכיח ומה עדיין לא ידוע.

אין כרגע תוצאות מחקר, מסכי מוצר מאושרים או מדדי השפעה שאפשר להציג כראיה להצלחה.

## 5. מבנה מוצע לקייס סטאדי עתידי

1. האתגר, קהל היעד והאילוצים.
2. גילוי, מחקר, הגדרת יעדים והקמת בסיס ידע מקצועי.
3. בחינת חלופות, שינויי כיוון והחלטות.
4. בניית חוויית הלמידה, התוכן, התרגול וההערכה.
5. אפיון, עיצוב, פיתוח ובדיקת המוצר.
6. שיתוף הפעולה עם AI: תרומה, כשלים, תיקונים ובקרת אדם.
7. תוצאות בפועל מול היעדים ומגבלות המדידה.
8. רטרוספקטיבה: מה עבד, מה לא, ומה היינו משנים.

## 6. נוהל תחזוקה מוצע

- היומן הוא כרונולוגי ומצטבר. לא מוחקים החלטות ישנות כשמשנים כיוון: מוסיפים רשומה שמפנה לרשומה הקודמת ומסבירה את השינוי. תיקוני עובדות יסומנו במפורש.
- מעדכנים בסיום שלב משמעותי, לאחר החלטה שמשנה כיוון, אחרי ניסוי או בדיקה, או כשמתגלה טעות מהותית. אין צורך לתעד כל הודעה.
- משתמשים ב־`DECISIONS.md` להחלטות מחייבות ומצב אישור, ב־`PROJECT_STATUS.md` לסטטוס ולצעדים הבאים, וביומן הנוכחי לסיפור, לנימוקים, לראיות וללמידה. במקרה של סתירה בודקים את ההחלטה העדכנית ומעדכנים בהפניה.
- בפתיחת עבודה משמעותית קוראים את הגרסה האחרונה. בסיום מוסיפים רשומה, מעדכנים תאריך וגרסה, ומוודאים שהעובדות מבוססות ושאין חומר לא ציבורי.
- עד לחיבור GitHub יש לשמור את הגרסה האחרונה בקובצי הפרויקט ב־ChatGPT, אם המשתמשת מוסיפה אותה לשם. לאחר החיבור מומלץ לשמור את הקובץ בשורש הריפו. אין להניח שעדכונים נשמרים אוטומטית משיחות אחרות.
- את המסקנות הסופיות כותבים רק לאחר שיש ראיות; גם כישלונות ותוצאות לא חד־משמעיות הם חלק מהתיעוד.

### תבנית לרשומה הבאה

```markdown
### JXXX — כותרת קצרה
- **תאריך:** YYYY-MM-DD
- **שלב / שיחת מקור:**
- **שאלה או צורך:**
- **מה נעשה בפועל:**
- **חלופות והנימוקים:**
- **החלטה / סטטוס:** מאושר / מוצע / פתוח / בוטל
- **תפקיד האדם וה־AI, מגבלות וטעויות:**
- **ראיות ותוצרים:** קישור או שם קובץ, גרסה; מה מוכח ומה לא
- **תוצאה / תובנה:** ממצא בפועל או השערה מסומנת
- **המשך / שאלות פתוחות:**
```

## 7. סנכרון התשתית

גרסה 0.3 משקפת את ההחלטות המאוחרות בתשתית הניהול. רשומות קודמות מתארות את המצב בעת כתיבתן, ולא את המצב הנוכחי. ראו DECISIONS.md ו-PROJECT_STATUS.md למצב העדכני.


## 2026-12-08 — Workstream 02: curriculum scope and sequencing
- Approved requirements: 2–3 months, Figma from zero, explicit transition from graphic design to UI, visual craft as a core competency, multiple design systems and transferable principles, at least one reverse-engineering exercise. Do not automatically elevate user suggestions into curriculum pillars.
- Alternatives: tool-first and UX-first blocks vs. parallel progressively integrated skills; chose latter as draft. Four standalone reverse-engineering projects vs. one targeted exercise plus transfer task; recommended latter to limit repetition and fixation.
- Evidence: CMU learning principles, cognitive-load and guidance-fading literature, design-fixation meta-analysis and official Figma beginner curriculum (links in docs/curriculum.md). Evidence supports general instructional principles, not the precise hours or a measured effect in this UI course.
- Draft output: docs/curriculum.md v0.2; 15 competency domains, CF levels distinguished from knowledge-map levels, dependencies and 9 modules totaling 300 hours. Duration range is approved; 300 hours and module structure are estimates, not approved or validated. No lessons or website design produced.
- Next: measurable unit objectives, prioritization and detailed workload; coordinate with workstreams 01/03/04 for claim review and teaching/assessment design. Pilot candidate remains open.


## 2026-12-08 — Workstream 02: detailed curriculum v0.3
- Produced docs/curriculum-detail.md: 9 modules, 36 units, 108 headings, prerequisites, performance objectives, evidence/assessment, CF levels, knowledge references, 300 hours (75 instruction + 164 practice + 61 feedback/assessment). Kept M01–M09 identifiers; detailed document is linked from the curriculum, not a competing source.
- Choices: 12 weeks at 25 hours as default planning scenario, 10 at 30 as alternative; eight weeks at 37.5 is not recommended as default. Prioritized UI craft, Figma, transfer and complex workflows. One reverse-engineering unit, no requirement for paid libraries. Proposed M01-U02 as pilot before Figma proficiency is required; M01-U01 diagnostic precedes it. Assessment gates based on evidence rather than completion; capstone scoped to a fictional module.
- Narrow source check: CMU alignment/objectives/learning principles, IES practice guide, W3C WAI designer curriculum, Figma beginner curriculum. No claim-level KB promotion; hours and thresholds inferred, not measured.
- Structural QA: all 36 units have prior dependencies or explicit entry, each dependency refers to an earlier unit; each module sums correctly, total 300, all 108 headings have IDs. No lesson content or final rubrics created. Open: owner review of draft, source validation with 01/03, pilot template and feedback with 04/06, mentor availability, participant recruitment and workload validation. No public learner data.


## 2026-12-08 — Workstream 03: source methodology and HF intake
- Project owner approved the source methodology and continuation. Adopted existing canonical YAML rather than competing JSON; preserved DA-006 ownership and source IDs. Reviewed R001/R003/R004/R012/R045 and registered R075–082; documented varying access depth, reader roles and copyright restrictions. No new purchases or lesson content.
- Sources include professional guidance, academic textbook, two ISO catalog references, historical and countervailing evaluation research, and two Hebrew course listings. DOI/chapter access was incomplete; catalog/abstract is not full-text review. ISO text and AI reuse not permitted; record links only. OUP ND license and NN/g translation restrictions require caution. No claim-level KB approval.
- Found malformed LS-11 YAML coverage entry with R064 already mapped in its source record; fixed list syntax and coverage flag. No change to learning-science conclusions. QA: 82 unique R IDs and malformed-list pattern absent; full YAML parser not run in connector environment.
- Outputs: sources/source-methodology.md, sources/reviews/RB-HF-01.md, registry v0.5. Next: handoff to 01 for HF evidence appraisal and continue Hebrew course/visual craft and complex-systems source discovery; align with syllabus.

## 2026-12-08 — Workstream 07: initial product discovery
Created [product discovery draft](docs/product-discovery.md) after reviewing existing requirements and project decisions. Proposed training + practice + reference library; distinguished learning completion from competence. Initial public documentation benchmark of five products; no logged-in testing or user research yet. Considered local progress versus remote monitoring; deferred architecture, MVP, accounts and UI pending needs validation. Duration target 2–3 months reported in curriculum discussion; curriculum owner to reconcile existing draft. No implementation, private learner records or new paid dependency. Next: mentor/learner research, task walkthroughs and pilot.

## 2026-12-08 — Workstream 01 RB-LS-03
Compared prior knowledge vs observed performance, tool mastery vs professional competence, unsupported independence vs guided SRL. Proposed diagnostics, KSB mapping and scaffolded SRL. Added 9 sources, 12 CL, 3 draft KB, 4 Skill candidates. Publisher access and review gaps recorded. Parallel workstreams changed main and independently allocated R075–082; preserved those IDs and reassigned unpublished RB-LS-03 records to R083–091, with references updated. No private learner data, final syllabus/site changes or new paid dependency. [Research](docs/research/RB-LS-03.md).


## 2026-12-08 — Workstream 04: approved framework and implementation proposal
- Owner approved ten stage-1 principles. Chose 4C/ID as organizing model, complementary evidence-informed teaching methods rather than a single technique; approval concerns planning, not research validation. Stage 2 LP-01–15 rules proposed; no final templates or assessments.
- Checked curriculum v0.3 and existing RB-LS-01/02. Retained four axes and CF1–4, separated scaffolding from competency; reconciled recurring analysis with at least one full reverse-engineering exercise (no requirement for repeated full projects). 300 hours and 5–15 minute practice remain estimates, not measured evidence.
- Updated docs/learning-methodology.md v0.2; public-safe general content only. Source review remains in_review and claim validation is owned by 01/03. No learner data, site, new paid tool or syllabus changes. Next: module/unit/lesson architecture, practice, assessment, adaptation, templates and pilot QA. No pilot outcome yet.


## 2026-12-08 — Workstream 02: approved baseline and curriculum QA (v1.0)
- Owner approved the detailed v0.3 curriculum and continuation; D15 records planning approval, not empirical validation. Preserved scope, 9 modules, 36 units, 108 topic headings and 300-hour budget. Selected M01-U02 as pilot planning target. No lessons or site produced.
- Reviewed against D14 and RB-LS-01/02/03 planning handoffs, plus CMU learning principles, WAI designer modules and 4C/ID primary framework web pages. Identified gaps in integration, retrieval, early ethics/accessibility, small content coverage omissions and distinction between diagnostic/guided/independent performance. Added four task complexity levels (existing activities, not extra projects), scheduled review within existing time, explicit scope guardrails, CF3 pilot support, and G0 no pass threshold. No source status promotion. Alternative of adding modules/hours rejected to preserve approved duration.
- Limitation: 300 hours was allocated top-down, not a measured independent estimate; no extra contingency, mentor estimate and thresholds need calibration. Recommended checkpoint after week 2/G1 and controlled scope reduction if needed. 108 headings are not 108 required pages. Pilot cannot validate full-course feasibility.
- CUR-01 handoff created for workstreams 01/03/04/05/06/07/10/11. No claim that these streams have consumed it. Next: verify sources, template, rubric, content, readiness, pilot and iterate. Preserve private learner data outside public repo.

## 2026-12-08 — Workstream 01 RB-LS-04
Compared fixed multimedia formats vs purpose-driven accessible options, satisfaction vs demonstrated outcomes, answer generation vs guided AI tutoring. Evidence includes two randomized educational studies in different contexts, not a test of UX training. Proposed distinct learning/practice/review/assessment AI modes, pre/post/transfer pilot evaluation, accessibility safeguards; no final product decisions. Nine new sources, 14 claims, 3 draft KB; full KM-08 outline covered, evidence gaps remain. No personal learner records, content copying, paid dependency or deployment. [Batch](docs/research/RB-LS-04.md).


## 2026-12-08 — Workstream 04: learning architecture v0.3
- Owner approved stage 2 model and implementation rules. Reconciled curriculum D15 and CUR-01 pilot handoff (M01-U02 selected, CF3, 5-hour estimate); previous candidate wording superseded. Preserved all 108 topic IDs, no fixed page count or competing curriculum.
- Proposed stage 3: logical hierarchy program/module/unit/lesson/activity, four lesson types, required and conditional content, core/support/enrichment, time bands, outcome-to-evidence links and independent completion/feedback/competency states. Alternatives: rigid lesson template vs. flexible shared structure; separate mandatory exams vs. integrated performance evidence; selected latter approaches to reduce redundancy. No technology or MVP decision.
- Pilot allocation checked: 120 learning + 120 practice + 60 assessment/feedback/revision = 300 minutes; delayed retrieval scheduled within later unit budget. No actual learner timing or outcomes, no validated assessment anchors. RB-LS-01/02/03 limited planning only, no promotion of claims. No private learner data, lessons, exams, site changes or paid dependencies.
- Next: stage 3 owner review, practice methodology, assessment/feedback, independent learning, templates and pilot QA; coordinate with workstreams 01/03/05/06/07.

## 2026-12-08 — Workstream 07: expanded benchmark and research plan
Reviewed public product documentation for eight products, distinguishing documented behavior from proposed implications. Uxcel and Designlab prioritized for direct comparison, Campus IL for Hebrew context. Two deep links unavailable; Mobbin search returned quiz-authoring flows instead of learner journeys and was excluded. No logged-in tests or user interviews. Reconciled D13–D15 and CUR-01; drafted mentor/learner questions, pilot measures and progress options in [product research](docs/product-research.md). No new approval, implementation or paid dependencies. Next: validate mentor workflow, learner needs and pilot evidence.


## 2026-12-08 — Workstream 03: visual craft and pilot sources
- Preserved 100 prior source IDs, including concurrent learning-science updates; refreshed head and allocated R101–R113. Reviewed R015/R053/R022/R082 at limited depth; selected Carbon vs GOV.UK to teach transfer, plus Hebrew draft, WCAG and research abstracts. Campus IL direct open failed. [RB-UI-01](sources/reviews/RB-UI-01.md), [SRC-01](docs/handoffs/SRC-01-pilot.md).
- 113 unique R IDs and new coverage references checked structurally. Full YAML parser and independent review not run. No copied assets, purchases, lessons or claim-level approval. Next: enterprise patterns, Hebrew typography and remaining pilot evidence with 01.

## 2026-12-08 — KM-08 cross-review
Reviewed twelve draft entries and checked 55 explicit claim IDs, 42 review IDs and 113 source IDs in prior snapshot; no duplicates or missing explicit R references. Found a 4C/ID documentation gap vs approved methodology; supplemented with primary framework and review, avoiding causal overstatement. Checked four pedagogical candidates' selected files/license metadata; Scibly potential adaptation, Manning/Kohlman inspiration only, Learning Commons deferred. No copying, installation or new paid tools. YAML parser not run; open evidence/rights/pilot gaps retained. [Audit](docs/research/KM-08-cross-review.md).


## 2026-12-08 — Workstream 03: Enterprise UX source discovery
- Read current knowledge map/registry; addressed CX-02/07/09/11 initial gaps, strengthened tables, bulk selection, filters, chart selection, expert workflows and interruptions. R117–R132 added, preserved 116 prior IDs. Compared PatternFly/Carbon/SAP and separated data model, business states, authorization and concurrency from UI appearance. NIST/OWASP and Azure technical references are mentor/AI candidates, not mandatory coding content. ONS chart guidance and UW study abstract distinguished. Cleveland/McGill publisher access failed; no results claimed.
- [RB-CX-01](sources/reviews/RB-CX-01.md) records sections, access, rights, limits. 132 unique IDs and all 12 CX coverage entries checked structurally; no full parser, independent review, claims or lessons. No paid dependency. Next: targeted full-text and Hebrew sources, product discovery/research and remaining pilot gaps with 01.


## 2026-12-08 — Workstream 04: practice methodology v0.4
- Owner approved stage 3 architecture. Proposed 12 practice principles and 16 reusable patterns; kept existing CF and separated complexity from support. Whole-task practice from early stages, focused drills for specific gaps, reintroduce support at a new complexity level; one full reverse-engineering exercise M02-U04 plus recurring short analysis.
- Reconciled D15/CUR-01 and RB-LS-01–04 handoffs; targeted check of MIT 4C/ID, CMU learning principles and design-fixation meta-analysis abstracts, not full-text evidence validation. Alternatives: repeated isolated drills vs. whole tasks with targeted practice; mandatory repetition of full reverse-engineering vs. one integrated exercise and transfer; selected latter in each case.
- Pilot mapping 120+120+60=300 minutes, CF3 with documented guidance, no Figma prerequisite, delayed retrieval in later unit. No actual results, no grading thresholds or mandatory new tools. PT/K/S taxonomy and time estimates are planning proposals; no syllabus or site changes. No private learner data.
- Next: stage 4 approval, assessment and feedback methodology, independent learning, templates and pilot readiness; workstreams 05/06 to author actual tasks.

## 2026-12-08 — Workstream 07: research responsibility correction
Owner clarified that pedagogical questions belong to evidence-based methodology, not preference interviews. Updated [product research](docs/product-research.md) with approved D14/D16/D17 mapping, generalized context, and proposed lightweight feedback/progress approach. Mentor availability and daily schedule are contextual planning inputs; adequacy and actual workload remain untested. No change to curriculum, methodology or approved product scope.


## 2026-12-08 — Workstream 03: product thinking and user research
- Read current 24 PD/UR clusters; no empty cluster at intake. Added R133–R147, preserving 132 prior records. Compared problem framing and continuous discovery, survey methodology and qualitative research sampling. Distinguish small iterative UX rounds from interview saturation; Product Talk sources dependent. Campus IL and Braun/Clarke pages inaccessible directly; Hennink/Kaiser abstract indexed, not full review. No numeric sampling prescription.
- [RB-PD-UR-01](sources/reviews/RB-PD-UR-01.md), registry v0.11, pilot handoff supplement. Verified unique IDs and new cross-links structurally; parser and independent appraisal not run. All sources screened/in_review; no lesson, no copied assets or paid tool. Next: accessibility/RTL and content design gaps, empirical research and rights follow-up.


## 2026-12-08 — Workstream 04: assessment and feedback v0.5
- Owner approved stage 4 practice methodology. Proposed stage 5: six overlapping assessment purposes, AS-01–10, analytic criterion-level rubric, separation of CF/K/S and quality, existing G0–G6 gates, critical failures and revision without automatic average, feedback and human calibration. Reconciled D15 and CUR-01; no new gates or hours.
- Alternatives: aggregate grade vs. criterion-based competence profile; automatic AI scoring vs. formative AI assistance with human judgment; selected latter in each case. 0–3 and proposed threshold 2 on each core criterion are existing curriculum candidates, not validated standards. No mandatory weights or automated competency decisions. Reassessment needs independent evidence where required; no published answer key as evidence of independent performance.
- Rechecked CMU alignment/rubric pages, Panadero et al. 2023, Wisniewski et al. 2020 and authentic assessment review abstracts/selected sections; used RB-LS-02/04 and KM-08 cross-review for limited planning. No claim status promotion or new full-text systematic review. Pilot CF3, five-hour allocation and documented support maintained; baseline/post differences cannot isolate learning if support differs. No actual learner data, tests, pilot results or validated rubrics. 06 responsible for task-specific anchors and calibration; next stage 6 self-directed learning and mentor cadence.

## 2026-12-08 — Workstream 07: product definition
Created [product definition v0.1](docs/product-definition.md) after rechecking D01–D17, curriculum v1.0, methodology v0.4 and CUR-01. Proposed four connected capabilities, seven measurable goals and nine role-based scenarios. Recommended learner-centered portal and external/manual professional feedback over full LMS; avoided equating progress with competence and identified persistence/privacy and mentor bottlenecks. No user interviews, live usability or pilot results; thresholds and product decisions remain proposed. Next: IA, flows and candidate MVP with acceptance criteria.

## 2026-12-08 — Workstream 07: journey, flow and IA draft
Compared hierarchy-only, activity-only and hybrid information architecture. Recommended canonical curriculum with cross-cutting progress/reference entry points to preserve context and avoid duplication. Created [IA and flows v0.1](docs/product-ia-flows.md), mapping nine scenarios and goals to flows, content relations, pending-feedback and lost-state recovery, and seven tree-test tasks. Reconciled approved D18 practice framework and pending assessment stage 5. Continuation authorized drafting, not final scope approval. No primary research, tree tests, visual design, new dependencies or implementation. Next: requirements, edge cases and MVP prioritization.


## 2026-12-08 — Workstream 03: accessibility, Hebrew and RTL
- Preserved 147 existing records, added R148–R162. Closed AX-09 discovery gap with W3C i18n and CLDR Hebrew references; practical WAI course, APG patterns, COGA, evaluation and media guidance. Verified WCAG 2.2 selected clauses and inspected SI 5568 2023 PDF notice/introduction visually; distinguished professional target from legal obligation. Apple and gov.il index full pages unavailable; WAI listing canonical date differed from cached tracking link. No enrollment, purchase, copied content or website accessibility test.
- [RB-AX-01](sources/reviews/RB-AX-01.md) records scope and rights. 162 unique R IDs and new coverage links checked structurally; 11/11 AX clusters initially mapped; no full parser or human review. Next: UX writing/content design, DS and remaining research/rights gaps. No syllabus change or claim approval.


## 2026-12-08 — Workstream 04: guided independent learning v0.6
- Owner approved stage 5 assessment methodology, not empirical validity of scoring thresholds. Proposed stage 6 guided SRL, SL-01–12, daily/weekly routines, adaptive review, help escalation, progressive responsibility and minimal private tracking. Compared fully self-directed and rigid timetable approaches; selected structured flexibility with human review at meaningful points.
- Reconciled D15 (25 net hours/week, 300 total; 90–120 mentor minutes/week estimate) and product-research contextual availability (up to 8h day including breaks; flexible ~30 minutes/day). Five days illustrative: 5–6 net hours/day, 120 planned mentor minutes/week + 30 flexible allowance if available; no guarantee. No change to schedule baseline or new hours; daily example sums to 300 minutes, pilot 120+120+60=300. Review/feedback within existing budgets, not extra.
- Targeted web search verified Panadero 2017 SRL models, Edisherashvili et al. 2022 distance learning review, Dunlosky 2013 and Donoghue/Hattie 2021 retrieval/spacing via abstracts/excerpts; relied on existing in-review research handoffs. Proposed timings and spacing intervals not proven for UX beginners. No evidence-status promotion, actual observations, personal details, deployment or technology choices. Journal write conflicted with concurrent repo update; refreshed latest file and preserved other workstream entries before retrying. Next: stage 6 review, stage 7 templates, QA/handoff and pilot readiness.

## 2026-12-08 — Workstream 07: detailed requirements and edge cases
Expanded canonical [requirements.md](docs/requirements.md) v0.2, preserving prior version in Git. Mapped 49 functional requirements to goals and flows, 12 proposed quality requirements, nine business rules and 27 edge cases. Distinguished activity, feedback, competence and content availability; addressed failed persistence, public answer-key exposure, external mentor provenance and version changes. Checked W3C WCAG 2.2 standard for proposed AA target. Assessment stage 5 and thresholds still pending; no automatic grading of open design, new paid dependency, architecture or implementation. No tests executed. Next: MVP scope and acceptance/traceability review.

## 2026-12-08 — RB-HF-01/02
Reconciled draft PR #1 with current main registry, reassigned unpublished IDs {"R148":"R163","R149":"R164","R150":"R165","R151":"R166","R152":"R167","R153":"R168"}, retained both source review texts at same path. Added 13 claims, four KB. Compared perception vs pixel rules, memory vs menu limits, model vs implementation, cues vs state. Selected Wondelai references reviewed; rigid claims rejected. Two empirical texts inaccessible in full. No private data, copying, installation or syllabus/site changes. [Batch](docs/research/RB-HF-02.md).

## 2026-12-09 — Workstream 01: HF cross-review / UX Research foundation
- Rechecked pilot-critical claims against GOV.UK and NIST sections; located author preprint of Hertzum & Jacobsen (2003), inspected sections and table, clarified reliability vs validity; not independent of R080 (2001). Preserved all earlier drafts and decisions. Added one supplemental HF claim and review taxonomy proposal; no active Skill.
- RB-UR-01 adds 16 CL, six KB drafts; 12 source rows using existing IDs (10 section reviews, 2 indexed abstracts). No new R IDs, fixed sample rule, primary participant research or rights clearance. Academic sample-size full access failed; rights and human review pending. [Batch](docs/research/RB-UR-01.md), [audit](docs/research/KM-01-cross-review.md). Next: UR-02/05/07/08/11 and pilot-specific gaps. All in_review.

## 2026-12-09 — Workstream 07: MVP prioritization
Created [product-mvp.md](docs/product-mvp.md) v0.1 against requirements v0.2 and D01–D19. Mapped all 49 unique FR to minimal software (37), mandatory content/manual process (10), or next-release enhancement (2); 12 NFR apply to shipped scope. Chose lightweight learner portal recommendation over reading-only site or LMS; compared manual, local+backup and authenticated sync. Recommended basic backup at first tracked release due to continuity risk; technical feasibility open. Defined standalone M01-U02 pilot after M01-U01, R1 first verified content slice, R2 content expansion and R3 evidence-driven capability expansion. No fabricated effort estimates, primary research, test results, approval or code. Stage 5 methodology approved (D19), numerical thresholds remain for calibration, stage 6 proposed. No new service or deployment. Next: consolidated product spec and traceability review.


## 2026-12-09 — Workstream 04: learning templates v0.1
- Owner approved stage 6. Created 15 fillable templates plus guide under templates/learning; existing nine research/knowledge/Skill templates preserved. Shared lesson base + four extensions selected over four duplicated complete templates; Markdown is a portable authoring convention, not CMS architecture. Separated author/learner/evaluator, public training practice vs private live assessment keys and submissions.
- Mapped to approved curriculum and methodology; retained O/CF, K/S/PT, G0–G6, 300h and pilot 120/120/60. Reviewed DA-006, CUR-01 and SRC-01; evidence and rights gaps still block mandatory content. No new empirical research claimed, full lessons/tests, Skill installation, paid services, user records or site implementation. Template set proposed for approval; stage 8 quality review and handoff, stage 9 pilot after readiness.

## 2026-12-09 — Workstream 01: RB-UR-02 and KM-02 cross-review
- Reviewed selected public sections from GOV.UK, Pew, AAPOR, Christensen Institute, NN/g, Microsoft Research and Mobbin terms; Kohavi publisher abstract only. Reviewed E04 README, MIT license, plugin metadata and main SKILL.md (blob 9b2076a4bb19d8e25d9c0a88846b5934e359ba58). Recommended adapting the four research lenses and evidence labels, not assumptions of familiarity, fixed quotas or obligatory FigJam. No execution, external assets or new paid tools. Added 17 CL, five KB drafts and scoped KM-02 audit. Verified 33 unique UR IDs across both batches and five new KB headings. 34/91 draft clusters; no release/skill approval. Local aliases pending source reconciliation. [Batch](docs/research/RB-UR-02.md).


## 2026-12-09 — Workstream 03: UX writing and content design
- Preserved 174 previous R IDs; added R175–R187 and revisited R027/R028/R030. Mapped CW-05/08/09 gaps with GOV.UK, Carbon, Microsoft and NN/g; Hebrew government guide PDF extracted sections, screenshot failed. No claims from visual examples or inaccessible Campus IL course. Differentiated message severity, recovery, empty states and comprehension. Owner accepts English sources; quality-first selection, Hebrew instruction maintained, individual reading proficiency pending. No new mandatory reading or private data.
- [RB-CW-01](sources/reviews/RB-CW-01.md); 187 unique IDs and new links verified structurally, 9/9 CW initial mapping. No full YAML parser, independent appraisal, empirical review, purchases or redistribution. Next: Design Systems sources and remaining domain/QA gaps.

## 2026-12-09 — Workstream 07: consolidated PRD and design handoff
Created [PRD v1.0-draft](docs/product-prd.md) as a canonical index linking rather than duplicating requirements and research, and [PROD-01](docs/handoffs/PROD-01-design.md) for 08. Rechecked D01–D20 and methodology v0.7/learning templates proposal. Ran mechanical document checks: 49 FR mapped exactly once with matching names (37 product, 10 content/manual, 2 next), valid references to seven PG and nine UF; 12 NFR, nine BR, 27 EC counted. Identified gap between feedback required and feedback actually awaiting; proposed missing-record display pending 04/06 coordination, not new pedagogical status. Documented ten open dependencies and separate approval/design/development/release gates, candidate design surfaces and prototype tasks. No primary research, empirical results, user-test or technical validation; earlier benchmark is desk research. No approval inferred from continuation, no visual design, code or deployment. Next: scope approval and pilot/tree validation, then design with approved/clearly labeled sample content.

## 2026-12-09 — Workstream 01: RB-PD-01
- Compared Double Diamond, Lean UX and Opportunity Solution Tree as complementary frameworks, not proven superior methods. Reviewed GOV.UK requirements and prototype guidance, MoJ IA, NN/g/IxDF flows. Inspected sections of Dow et al. (2010) and Houde & Hill (1997) PDF originals; checked first-page screenshots. Dow experiment involved graphic ads, so transfer to UX is indirect. Added 17 CL, six KB drafts + PD-01 supplement. Verified 21 unique PD claims including four previous ones. No source copying, new purchases, active skills or curriculum/site changes; five provisional source aliases pending reconciliation. All in_review. [Batch](docs/research/RB-PD-01.md).


## 2026-12-09 — Workstream 03: pilot-based language support
Owner confirmed keeping professional sources as selected and deferring translation needs until the pilot. Recorded a proposed formative checkpoint separating reading-language barriers from professional comprehension. Original Hebrew teaching and English terminology retained; no individual learner data, translated source material, new hours or procurement. Translation rights and support scope remain open.


## 2026-12-09 — Workstream 03: Design Systems
- Preserved 187 existing IDs, added R188–R203. Compared token taxonomies and portable interchange without treating any as universal; contrasted full systems and unstyled primitives. Added governance and QA sources. M3 JS shell and SAP token detail inaccessible; official codelab/public architecture used, internal-labeled sections excluded. Storybook visual tests refer to Chromatic; costs not assessed and no integration adopted. [RB-DS-01](sources/reviews/RB-DS-01.md).
- 203 unique IDs and new cross-links structurally verified; full parser, independent appraisal, tests and rights review not run. All candidates screened/in_review. No private designs, mandatory reading, code installation or new decision. Next Figma practical resources, alias reconciliation and remaining gaps.

## 2026-12-09 — Workstream 01: RB-PD-02 / KM-03
- Reviewed selected APG, Carbon, GOV.UK, Lean Startup, Intercom, Figma and service blueprint guidance; HEART abstract only. Added 18 CL and six KB drafts; structural check 39 unique PD IDs across batches, 13 clusters. Recorded owner's clarification that designer is a product team member, collaborating with engineering throughout lifecycle. No coding requirement, mandatory paid Dev Mode, external skill installation or scope changes. All in_review. [Batch](docs/research/RB-PD-02.md) and [cross-review](docs/research/KM-03-cross-review.md).

## 2026-12-09 — Workstream 07: owner approval of product planning baseline
Owner explicitly approved four proposed product decisions. Recorded D21, updated PRD v1.1, MVP v0.2 and PROD-01 v0.2. Gate A complete; design workstream may start. Approval covers direction, hybrid IA, 37/10/2 allocation and local progress with manual backup as leading feasibility candidate. No change to FR allocation, syllabus or methodology. OPN-02–10, user research, content pilot, technical feasibility, final design and release remain open. No design or code produced in this step.


## 2026-12-09 — Workstream 04: stage 8 methodology QA and handoff
- Owner approved stage 7 (D22); structural audit of snapshot dd58ecb78cde1f3c719b8ccfaab8c276511d2755: 36 units/108 topics unique, 9 modules, 75/164/61=300h, 12 ×25, prerequisites all earlier, 16 PT, 15 templates + guide, 41 relative links existing. First parser used wrong column index and first aggregate link check hit tool-call limit; reran with corrected column and smaller scope, successful checks recorded. Not independent source appraisal or live pilot.
- Reconciled PRD feedback-before-record gap, SRC-01 language follow-up and CF/assessment boundaries. v0.2 template clarification and v0.8 methodology; no changes to approved curriculum or new feedback status; baseline/post timing differs, compare matched evidence only. Prepared LEARN-01 with objectives, activities, time and owners. Evidence approval/rights, actual content, calibrated assessment, accessibility, availability and private tracking block delivery. Stage 8 review pending; no pilot results, new services or website approval.

- Concurrent product approval D21 arrived during write; compared base/current/candidate trees, preserved workstream 07 updates, assigned D22 to stage 7 and reconciled links/status. No reversal of product approval.


## 2026-12-09 — Workstream 04: stage 8 approved; preparation for pilot
- Owner explicitly approved stage 8 and LEARN-01 (D23). Methodology v0.9 planning baseline consolidates stages 1–8; LEARN-01 v0.2 records execution sequence and six readiness/observation checkpoints. 01/03 close only necessary evidence/rights; 05/06 coordinate one unit in parallel, 10 reviews assembled actual package, owner confirms readiness and private record. 02 protects syllabus; 07–09 proceed independently under their own approvals; 04/11 observe and revise only with real data.
- Rechecked latest repository snapshot 83639d88a02f8281db46c2c785c01ba786b6716c, existing QA and handoff; approval applies to planning and not pilot delivery, individual claims or calibrated scoring. No new research/technical choice/paid tool or measured result. Stage 9 not_run. Proposed P01–P06 are tracking labels, not new learner gates or extra activities; use current evidence before changing status.

## 2026-12-09 — Workstream 01: RB-UI-01
- Reused 03's visual source intake, rechecked selected Carbon, GOV.UK, Ant, NN/g, W3C and web.dev sections; Rello et al. (2016) PDF abstract/methods/results/limitations and first-page screenshot. Desktop text-reading results not a universal UI/Hebrew font size. Separated WCAG 2.2 contrast, text resize/spacing, target size, reflow from system-specific values. Added 22 unique CL, six KB drafts. Four provisional aliases pending 03 reconciliation. No source assets copied, Figma design changes, paid tools, skills installed or curriculum/site changes. All in_review. [Batch](docs/research/RB-UI-01.md).


## 2026-12-09 — Workstream 03: Figma practical learning sources
- Preserved 203 IDs, added R204–R223, updated R039. Compared official training with approved curriculum; beginner course listing requires Starter account but no paid plan, videos/companion file not viewed. Starter constraints recorded (local assets yes, cross-file libraries/multiple modes/conditional prototypes/Dev Mode paid; three team Design/Sites files and three team-file pages). Proposed local one-file practice and manual handoff; no purchase or syllabus change. Community free file licensing differs from plugins and documentation; individual rights pending. [RB-FIG-01](sources/reviews/RB-FIG-01.md).
- 223 unique IDs and new coverage links structurally checked. No YAML parser or live tool test, no actual Figma work, no claim approval. Next AI, alias reconciliation and learner curation.

## 2026-12-09 — Workstream 07: lightweight gamification proposal
Owner expressed interest and authorized research. Reviewed focused publisher research (2020/2024 meta-analyses) and public Uxcel, Duolingo, Khan Academy and Codecademy documentation, not logged-in testing or verified pedagogy. Proposed professional growth rather than points/streaks: journey, recognition with provenance, informational feedback, short challenges, flexible goals and retrieval. Detailed skill map remains deferred. Mapped GM01–07 to FR, identified new recognition behavior and optional goal field for explicit approval/estimate, added safeguards and standalone pilot validation. [Proposal](docs/product-gamification.md). No change to D21, syllabus, gates, code, approved claims or release.

## 2026-12-09 — Workstream 01: RB-UI-02 / KM-04
- Reused prior source intake from 03 and reviewed selected APG, WCAG, DTCG, Ant, Carbon, PatternFly, Material codelab, Figma, Radix, GOV.UK, USWDS and Storybook sections. Added 22 CL and seven KB drafts. Verified 44 unique UI claim IDs across two evidence files and 13 cluster identifiers. Preserved product-team role and owner Ant/variable instruction for actual Figma design, general teaching remains transferable. No private Figma access, code, paid dependencies or active Skills. All in_review. [Batch](docs/research/RB-UI-02.md) and [audit](docs/research/KM-04-cross-review.md).


## 2026-12-09 — Workstream 05: content preparation
- Read approved curriculum, D22/D23, LEARN-01, SRC-01, HF evidence and authoring templates. Preserved M01-U02, three headings, 120/120/60 minutes and CF3; chose a proposed fictional community-center appointment example, not a live task. [CONTENT-01](docs/handoffs/CONTENT-01-pilot.md) maps O01–04 to observable evidence and descriptive criteria for 06 review; no new rubric IDs or thresholds.
- No documented 06 agreement found; LEARN-01 requires it before lesson authoring. Source/claim/rights remain in_review; limited planning only. Prepared handoff rather than full lesson text or parallel curriculum. Structural timing/ID check only; content, rights, accessibility, calibration and actual pilot not tested. No private data, new paid tool, code or approved decision.


## 2026-12-09 — Workstream 03: AI in design workflow
- Preserved 223 prior R IDs, added R224–R245. Separated AI-assisted design tasks from design of AI products; compared fixation/creativity/critical-thinking abstracts, synthetic participant limitations, recent NN/g context report and dependent methodology (artifact scores, not usability metrics). NIST selected PDF section and screenshot inspected. Bastani already R097, direct re-open failed, correction indexed; no duplicate or status promotion. Figma AI entitlement and credits scoped to documentation; no feature execution, setting change or paid dependency. MDN gives initial X-04 mapping. [RB-AI-01](sources/reviews/RB-AI-01.md).
- 245 unique source IDs and new coverage links structurally checked; full parser, rights and independent review remain. No full article copying or individual learner data. Next alias reconciliation, targeted gaps and learner curation. No syllabus change.


## 2026-12-09 — Workstream 06: first pilot assessment draft
- Reviewed CUR-01, LEARN-01, SRC-01 and approved methodology/template v0.2. Preserved CF3/S4, 300-minute budget, O01–04 and G0 diagnostic; no Figma, visual-polish or English grade. Drafted public formative cases, R01–04 anchors and assessment specification; private parallel variants, possible solutions and synthetic calibration cases held outside public repo. Chose text mockups for standalone accessible draft; visual/RTL rendering and real learner comprehension not tested. Refined practice cases to distinguish three task-relevant observations; proposed matched 10-minute snapshots when feasible, full post 20 minutes, report confounds. Close transfer/parallel task equivalence and timing unvalidated; no actual test or measured agreement. [Draft](docs/assessment-pilot.md). Next coordinate 05, close P01, calibrate with mentor and review integrated materials before delivery. No personal data or keys committed.

## 2026-12-09 — Workstream 07: engagement scope approval
Owner explicitly approved the recommended lightweight GM01–06 and GM07 deferral. Recorded D24 and synchronized PRD, requirements, MVP, engagement and design handoff. Preserved original D21 allocations and existing learning outcomes; added FR50 minimum achievement recognition and FR51 flexible authored/manual goals, five edge cases and ten engagement safeguards. Optional persisted goal remains feasibility-dependent. Rationale: meaningful progress without extrinsic reward economy or false mastery, reuse existing activities and feedback. No extra learning hours, new gates, tested efficacy, final visuals, implementation or deployment. 04/06 coordinate evidence and criteria; 05 content, 08 design, 09 estimate, 10/11 validation.


## 2026-12-09 — Workstream 03: source reconciliation and HF gap
- Reviewed six existing 01 review files at current snapshot; mapped 44 aliases to canonical R records, retaining R179/R152 and splitting composite source groups only where distinct documents. 48 added, including two Fitts references; no duplicate PDF/DOI for same work. Inherited source-review depth clearly distinguished from fresh 03 checks. HF-08 choice overload/default/Hick targeted recheck, author PDF first-page screenshot; Fitts metadata and MacKenzie selected sections. LS supplement author/date verified; transfer limitations retained. 293 unique IDs, 97/97 initial mappings; new links checked structurally. [Review](sources/reviews/RB-SYNC-01.md), [alias map](sources/alias-reconciliation.md). No YAML parser, comprehensive deduplication, rights or claim approval. Preserve old claim docs; next QA and curation.


## 2026-12-09 — Workstream 01: RB-CX-KM-01
- Continued from KM-04 audit; reused 03's RB-CX-01 intake. Named distinct batch to avoid collision, split CX-01–06 from CX-07–12. Reviewed selected NN/g, PatternFly, Ant, APG, IBM, SAP and GOV.UK sections plus Microsoft relational example. Compared dense vs readable table, semantic table vs interactive grid, immediate vs explicit filter triggers and repeat-user vs unfamiliar forms. Wrote 18 claims and six fictional maintenance KB entries; re-fetched and verified unique IDs and cluster headings. Three local source candidates await 03 matching; Carbon failed to reopen. No new registry IDs, copied assets, private data, paid dependency, empirical study review or implementation test. Release blocked on evidence/rights/QA. [Batch](docs/research/RB-CX-KM-01.md).


## 2026-12-09 — Workstream 03: registry QA and Figma access
- Owner clarified paid Figma seat available; replaced Starter-only planning wording in policy/curriculum, preserved free fallback and no-new-purchase principle. No private account details, new hours or goals. Checked 293 source records and 97 coverage clusters; normalized 39 section statuses and R172/R173 index-only full text; preserved depth and previous status. 102 records explicit missing metadata, no guessed language/approval. Rebuilt Markdown index, preserved history link. No URL/title normalized duplicates; IDs/links/44 aliases intact. Container retrieval failed; strict line scanner run, optional full YAML validator added but not executed on repo. [QA](sources/reviews/RB-QA-01.md). No rights/independent appraisal or claim approval. Next learner curation, pilot-specific readiness and handoff.


## 2026-12-09 — Workstream 05: begin pilot authoring
- Read newly available assessment-pilot v0.1; mapped O01–04 to R01–04 and confirmed duration/support and separate public practice scenarios. No mentor calibration or access to private variants asserted. Reopened GOV.UK R045/R134/R133 sections for L01 and wrote original Hebrew explanations, a worked fictional scenario, text alternative and brief ungraded self-check within 30 minutes. Stored [L01 v0.1](content/drafts/M01-U02/M01-U02-L01.md) under temporary content/drafts path; not site schema or a learner-ready file. Author self-check only; claim/rights approval, private scenario review, full unit, accessibility and learner timing not verified. [CONTENT-01](docs/handoffs/CONTENT-01-pilot.md) coordination update; no new decision.


## 2026-12-09 — Workstream 06: assessment review v0.2
- Reviewed CONTENT-01 and existing v0.1. Identified cueing, repeated layout, double-counted issues, ambiguous third assessment issue and incomplete-vs-failed evidence. Reworked three practices into catalog, form/state and schedule, preserved four objectives and 120/120/60. Updated private parallel variants and keys outside public Git. Neutral instructions shared, 10-minute snapshot optional; close transfer and actual equivalence untested. Synthetic 10-case stress test of revised anchors included alternatives, partial evidence and critical flag; analyst-generated, no independent calibration or learner data. 06 side confirms CONTENT-01 mapping, no full integration yet. D24 recognition separate from assessed competence. [Review](docs/assessment-pilot-review.md). Remaining P01 source/rights, P03 mentor calibration, P04 accessible assembled unit and P05 authorization/availability. No release or new gate.


## 2026-12-09 — Workstream 01: RB-CX-KM-02 and KM-05 cross-review
- Reused 03 intake and checked selected NIST, OWASP, ONS, GOV.UK, Stately, Azure, NN/g, Carbon and WCAG sections; author abstract R130 contextual. Added bounded empirical claims on clinical alert repetition (2017 publisher abstract) and simulated interruption recovery (2025 selected sections); direct PubMed challenge for third candidate, indexed abstract only. No universal thresholds, implied causal proof or technical stack choice. Added 20 CL and six fictional civilian maintenance KB drafts; verified both batches' 38 unique CL and 12 cluster headers by refetch. [Batch](docs/research/RB-CX-KM-02.md) and [cross-review](docs/research/KM-05-cross-review.md). Retained prior unresolved evidence, three further candidate aliases, rights and human review gaps. Existing authorized paid Figma seat acknowledged, free fallback preserved. No actual security/usability/implementation tests, private data, new purchases, skill install or syllabus/PRD changes.


## 2026-12-09 — Workstream 06: independent learning and feedback model
- Checked methodology AS/SL, current PRD/MVP and FR-15–39/50–51, engagement D24, L01 draft and assessment v0.2. Chose authored self-check, reviewed deterministic single-select/true-false feedback, optional external manual AI in permitted practice, mentor decision for open assessed evidence and gates. Rejected keyword/free-text grading, mandatory AI and embedded service in R1; task-specific assistance and no live private keys/learner data public. Proposed three example questions as substitutions within existing lesson time only, not extra tasks. Proposed ACH01–03 with provenance and deduplication; no award from clicking, AI or quiz score. Ran isolated decision simulation: 18/18 examples matched expected output, valid metadata/evidence assumed; not product implementation or independent validation. 16 UI/workflow acceptance examples not_run. [Model](docs/assessment-feedback-model.md) / [checks](docs/assessment-feedback-checks.md). Mentor time 90–120 min/week remains estimate; no saving claim. No new approval, source claim, hours, gate, CF or service. 04/05/07 review exact content/recognition/support; 10 product QA later; P01–P05 remain unresolved.


## 2026-12-09 — Workstream 05: complete initial pilot lesson drafts
- Rechecked latest assessment v0.2 and existing decisions; authored L02/L03 around a fictional appointment service, with problem framing, alternatives, constraints, states, three distinct observations and possible task impacts. Added unit opening/summary and 17-term glossary; linked L01. Reopened R134/R135/R012/R003/R165/R004, distinguished guidance from standards and fictional examples from observations; no new source approval. Text/table illustrations selected for portability; graphical polish and actual rendering not tested.
- Mechanically reread files: 12 slots, 120/120/60, four O/R mappings, 17 unique glossary IDs, 10 relative targets. [Author review](content/drafts/M01-U02/review.md) records remaining release gaps: exact claims/rights, private assessment overlap, mentor calibration, clean learner assembly, accessibility, time/comprehension and independent QA. No new decisions, approved content, real learner data or pilot outcomes. Preserve single-unit limit.


## 2026-12-09 — Workstream 03: learner resource curation
36/36 units mapped, 106 optional learner placements (84 distinct), 171 author placements (119 distinct; 175 combined). Proposed 1–3 learner links per unit, Hebrew scope, estimated selected-section minutes, not measured or additional hours. Registry unchanged. Initial writes failed during parallel repo updates; core files recovered against newer head, readback verified order, IDs and optional flags. Five pilot links reopened; no full link/rights/claim review. Paid Figma seat/free fallback and language decision preserved. [RB-CURATE-01](sources/reviews/RB-CURATE-01.md). Next handoff and targeted release checks.


## 2026-12-09 — Workstream 01: RB-AX-KM-01 and KM-06 cross-review
- Reused 03 AX intake, checked selected WCAG 2.2 Recommendation and WAI/APG/COGA/I18N/CLDR HTML sections. Chose integrated 11-cluster batch to maintain cross-domain links. Clarified contrast/target exceptions, reflow, user spacing vs default typography, semantic names/roles/status, modal/grid keyboard behavior, mixed direction and locale adaptation. 28 CL, 11 original civilian KB entries; 20 source review rows and one local alias. Re-fetched five files and verified IDs and cluster headings. No empirical study or actual browser/AT/Figma test; Israeli PDF not reopened, current legal applicability not checked, rights and independent appraisal pending. [Batch](docs/research/RB-AX-KM-01.md), [audit](docs/research/KM-06-cross-review.md). No new approved requirement, purchase, syllabus or site change.


## 2026-12-09 — Workstream 03: foundation handoff and pilot source check
Read authored M01-U02 drafts (L01 v0.2, L02/L03 v0.1), glossary and assessment/LEARN handoffs. Reopened eight main cited public pages; checked GOV.UK, NN/g and NIST rights terms and identified narrower link/original-explanation use, no third-party graphics or copied ISO text. NN/g notices differ in some wording; retain link-only conservative scope. Suggested L03 clarification of resources relative to outcome; 01/05 own final claim/content review. [Pilot review](sources/reviews/RB-PILOT-SRC-01.md); [SRC-02](docs/handoffs/SRC-02-source-foundation.md) provides roles, priorities, maintenance triggers and remaining CX/related-version reconciliation. P01 not passed; no actual learner, accessibility, full parser or independent rights/claim audit. Proposed maintenance mode rather than expanding for count. Registry/curriculum unchanged.


## 2026-12-09 — Workstream 03 foundation closeout
Owner accepted recommendation to conclude initial setup and move to on-demand research/maintenance. Preserved source inventory and draft curation, DA-006 evidence/rights rules, pilot gates and open maintenance tasks. No new source, curriculum, procurement or release decision. Updated SRC-02, decision log and status; future checks triggered by actual needs or explicit requests.


## 2026-12-09 — Workstream 10: independent QA setup
Owner approved QA workflow. Reviewed curriculum and methodology excerpts, pilot handoffs and project documentation; consistent pilot scope/time/CF3 found. Recorded QA-0001 assessment comparability, QA-0002 status summary clarity, QA-0003 timing feasibility. Existing mitigations acknowledged; no confirmed defects or empirical validation. Created six QA files; reused canonical gates, deferred empty directories until needed. No reviewed deliverables modified. Next review actual draft package and pilot evidence.


## 2026-12-09 — Workstream 01: RB-CW-KM-01 and KM-07 cross-review
- Reused 03 CW source intake; reopened selected GOV.UK, Carbon, Microsoft, NN/g, W3C and Hebrew government landing-page sections; recorded R029 redirect. R187 PDF reopen failed, so no new PDF analysis or claim of visual verification. Chose integrated nine-cluster batch emphasizing exact system behavior, error recovery, permission disclosure, Hebrew language options and task-based content evaluation; 25 CL, nine fictional civilian KB drafts. 15 review rows, one new provisional alias. Re-fetched files, verified IDs and cluster headings. No empirical Hebrew study, rights clearance, independent review, actual tests or finalized academy voice. [Batch](docs/research/RB-CW-KM-01.md), [audit](docs/research/KM-07-cross-review.md). Draft coverage reaches 91/91 by cumulative count; full audit next; prioritize P01 with 03/05. No new purchase, syllabus or site change.


## 2026-12-09 — Workstream 06: reusable practice pattern guide
- Compared methodology PT-01–16, curriculum detail, approved templates v0.2, feedback model and actual 05 pilot unit draft; reused canonical practice/assessment/rubric/feedback/retrieval templates instead of introducing competing ones. Expanded all 16 IDs with fictional input/task/artifact, candidate criteria, K/S and estimated segment time, feedback and variant. Grouped into eight overlapping authoring families, nine rubric dimensions and existing nine modules/gates; no new exercise IDs or 36-unit content production. Kept Figma editable evidence distinct from images, local free fallback, one required full reverse engineering project, human evaluation, private live assessment and source review. Structural check unique IDs/fields/G0–6 passed; no actual tool, learning, rendering or timing tests; candidate criteria/timings unvalidated. [Guide](docs/practice-pattern-library.md). Next actual combined pilot review and QA-0001 before scaling; P01–P05 open. No new approval, procurement or implementation.


## 2026-12-09 — Workstream 05: visual learning material and learner-view assembly
- Owner authorized next content stage. Rechecked 03 source readiness and 10 setup, clarified L03 contextual usability wording. Created five original static HTML figures (role/context, alternatives, poster vs UI, state branches, before/after), with text descriptions and no external dependencies. Retained equal appointment options in comparison to isolate changes. Chose HTML rather than image-only assets for text fidelity and adaptable display; no claim of validated accessibility or graphical rendering.
- Attempted combined offline HTML learner package; connector action failed and no output was found. Used modular Markdown learner copies plus HTML illustration file instead; author documents remain canonical. Extracted public practices from assessment v0.2 without private assessments/keys; 6 files, 19 relative links, 5 figure IDs/captions checked after refetch. Minor Markdown spacing fixed. No browser, assistive tech, device, time or actual learner tests. No new paid tools, scope or architecture decision. [Review](content/drafts/M01-U02/review.md); P01–05 remain open and only draft review allowed.


## 2026-12-09 — Workstream 01: stage 15 KB-QA-01
- Recounted current KB/evidence records after first large read exceeded call limit; split into batches at pinned snapshot. 91/91 clusters represented, 300 unique CL; HF-08–10 inline, HF-07-005 supplemental, PD-01 split, LS-03 supplement. Compared selected cross-domain overlaps and preserved distinct scopes; eight pending aliases, Fitts-specific synthesis and other subtopic gaps logged. [Audit](docs/research/KB-QA-01-cross-domain.md). Reviewed actual authored and learner lesson text, selected glossary, earlier 03 source/rights review, reopened R003/R014/R012/R134/R165/R166 sections. [Pilot handoff](docs/handoffs/KB-01-pilot-claims.md) proposes two wording refinements and R014 traceability; no content edits. P01 remains in_review; human review, rights confirmation, actual QA and skill tests pending. Decision: stage 16 retrieval by explicit path, scope, claim status and provenance rather than copying or reorganizing existing KB; no approved new decision, syllabus, implementation or release.


## 2026-12-09 — Workstream 06: integrated pilot readiness and calibration kit
- Reviewed current learner L01–03, practice, unit, KB-01 and QA-R02; four O/R mappings aligned, no unlearned scored tool or heuristic, budgets unchanged. Actual private A01/A06 reviewed locally, similar density/prompt/evidence, near transfer only; matching HTML/Markdown representations v0.3, same support and response modality, plan optional nondisruptive 10-minute snapshot and no numeric gain if conditions differ. Added three original public static practice mockups and links; no external assets or active prototype. Private HTML parsed structurally (RTL, 3 rows/4 columns/3 prompts, no external dependencies); no actual rendering or learner tests. Prepared eight synthetic responses and separate proposed comparison for independent mentor scoring; no human agreement claimed. Recommend preserve full A03 after L03, consider strengthening existing brief active checks with 04/05; no extra activity. [ASSESS-01](docs/handoffs/ASSESS-01-pilot-readiness.md) requests independent retest of QA-0001/0004/0006; 10 owns closure. P01–05 not passed, no release or scale-up.


## 2026-12-09 — Workstream 01: stage 16 KB-INDEX-01
- Created [knowledge index](knowledge/index/README.md): metadata-only clusters.json and two claim shards; retained existing knowledge/evidence paths, identifiers, approval statuses and source ownership. Proposed 12 task profiles and seven slugs in task-routes.json, following approved architecture and triage. Executed read-back, current tree/blob, ID uniqueness/coverage and route expansion checks: 91/91, 300/300, 12/12 structural pass. 22 claims without lexical source-reference match; explicit original-row/alias fallback. Branch-ref lookup failed (used current blob hashes); concurrent file-create conflict retried successfully. [QA](docs/research/KB-INDEX-01.md). Chose transparent JSON/Markdown rather than duplicating content or adding paid/vector infrastructure; no runtime automation or measured token savings. All claims in_review, no independent approval or Skill installation; continue stage 17 and actual evals separately.


## 2026-12-09 — Workstream 01: stage 17.1 SKILL-KEM-01
- Authored first actual SKILL.md candidate under skills/drafts/knowledge-evidence-management (v0.1.0 in_review), short supporting protocol and ten candidate eval cases. Checked official Agent Skills spec and approved DA-006 policy, stage 16 retrieval contract, E04 scope. Chose shared repo links instead of duplicated corpus, with draft location to avoid intended activation; actual runtime packaging and official validator still open. First write conflicted with concurrent commit; checked absent target and retried successfully. Re-fetched four files: 32 links resolved, name/frontmatter fields and eight sections checked, ten unique EV-KEM IDs, RT-09/12 match. [Review](docs/research/SKILL-KEM-01.md). No Evals executed, human review, approval, installed Skill or measured performance. No new dependency, source registry change, site or curriculum change; P01 remains separate. Next UX & Product Design.


## 2026-12-09 — Workstream 01: stage 17.2 SKILL-UXP-01
- Authored UX & Product Design v0.1.0 draft, workflow reference and 12 Evals. Used current PRD, approved architecture, stage 16 routes, PD/CX/UR material and E04 review; proportional workflow rather than mandatory artifact quotas, optional four inspiration lenses, separate facts/assumptions, requirements/business rules/states and observable acceptance criteria. Extended complex-system checks for selection, authorization, partial/unknown outcome, concurrency, data and RTL; fictional library example. Preserved product-team role, design-system instruction and workstream ownership; no external Skill code copied. Re-fetched four files and verified 30 relative references, frontmatter fields, eight sections, 12 unique eval IDs, three routes and manifest. [Review](docs/research/SKILL-UXP-01.md). No behavioral or runtime validation, actual user research, implementation, Figma writes or new approved decision. Two Skills drafted, next UI & Design Systems.


## 2026-12-09 — Workstream 11 measurement toolkit
Approved stages 1–2 in chat; proposed stage 3 [toolkit](docs/feedback-measurement-toolkit.md). Cross-check of methodology and assessment exposed duplicate proposed competency/support scales; retained canonical CF/S and local rubric, distinguished target achievement from CF4. Chose manual records over analytics and reused 300-minute pilot activities. Baseline/post differing durations limit numerical comparisons. No added tests, individual data, or outcomes; stage 3 review pending. Lesson: measurement must align with existing objectives and support conditions before interpretation.


## 2026-12-09 — Workstream 01: stage 17.3 SKILL-UIDS-01
- Authored UI & Design Systems v0.1.0 draft, visual craft/component reference and 14 candidate Evals under DA-006. Read current UI KB, AX cross-review, design documentation and RT-06. Emphasized visual reasoning over arbitrary pixel rules; reuse/compose/extend/new with justified task/accessibility exception; actual Ant instance/property/variable inspection in authorized Figma work vs separate academy library selection; preserve private library assets. Explicit distinction between binding and matching value, component state and business state, static design vs runtime accessibility. Re-fetched four files, verified 30 relative references, frontmatter fields, eight sections, RT-06 and 14 unique EV-UIDS IDs. [Review](docs/research/SKILL-UIDS-01.md). No Figma inspection or writes, actual Evals, implementation, independent human review, activation, paid dependency or new approved decision. Three Skills drafted, next Design & Content Review.


## 2026-12-09 — Workstream 11 pilot preparation
Owner approved measurement tools; [MEASURE-01](docs/handoffs/MEASURE-01-pilot-protocol.md) proposed after checking LEARN-01 and ASSESS-01. Separate standalone learning, usability and integrated pilots to avoid conflating learning and interface difficulties; not a controlled causal comparison. Preserve existing readiness gates and time budget. Record unmatched baseline/post conditions rather than misleading gains; no continuous mentor observation required. Private storage approval and actual readiness still pending. No learner data or results published.


## 2026-12-09 — Workstream 01: stage 17.4 SKILL-DCR-01
- Authored Design & Content Review v0.1.0 draft, evidence-bound review workflow and 14 candidate Evals under DA-006. Read current QA standards/gates/register, QA-R03/04, selected UR/AX/LS KB and task routes. Used existing confirmed/suspected/improvement and P0–P3 taxonomy, explicit evidence/retest/owner, no universal UX score or certification. Separate screenshot/design structure/runtime/task and learner assessment evidence. Human calibration, approved support conditions and private learner evidence protected. Cross-skill and controlled comparison case design responds to QA-0011/0012 without claiming closure. Re-fetched four files and checked 39 relative references, frontmatter fields, eight sections, routes and 14 unique IDs. [Review](docs/research/SKILL-DCR-01.md). No actual artifact test, model Eval, independent human review, QA closure, activation, paid dependency or new approved decision. Four Skills drafted, next Curriculum Design.


## 2026-12-09 — Workstream 09 foundation kickoff
Owner explicitly approved TECH-06 stack after comparative smoke builds and corrected 3/3 browser retest. Recorded approval in DECISIONS.md. Chose isolated site/ directory and dev/site-foundation branch to protect concurrent content/documentation work. Created minimal synthetic component gallery, provisional theme tokens, RTL, temporary Base UI button, exact direct dependency versions and browser/CI checks. Draft PR #3; CI run 48380288270 initiated, not yet verified at record time. Lockfile, actual shadcn component source, Tabler, content and storage contracts remain outstanding. No real content, merge, paid dependency or publication. Lesson: distinguish verified experimental results from new application code and keep design approval separate from technical authorization.


## 2026-12-09 — Workstream 11 analysis and improvement planning
Stage 4 approved; proposed [workflow](docs/feedback-analysis-improvement.md) separates evidence, interpretation, prioritization and measured effect. Reuse QA P0–P3 and existing register to avoid duplicate defect tracking; RICE rejected for now because reach is unmeasured. Verification contract distinguishes implementation from learning benefit. Existing QA-0001/0003/0013/0017 and 0011/0012 referenced for measurement coordination, not new findings. No results, private records or release approval.


## 2026-12-09 — Workstream 01: stage 17.5 SKILL-CUR-01
- Authored Curriculum Design v0.1.0 draft, alignment/dependency/time-budget workflow and 14 candidate Evals under DA-006. Used current curriculum and methodology, LS-01/02/03, RT-01, CUR-01/LEARN-01 and QA-R04. Preserved CF/K/S/L distinctions, learner and mentor time estimates, scope and pilot CF3/S4/300 minutes, no Figma prerequisite. Added checks for early component instance use/accessibility, reverse engineering with transfer, ambiguous prerequisites and workload; no closure of QA findings. Current 09 stack approval does not alter Figma learning. Re-fetched four files: 44 relative links found, no missing targets, eight sections, frontmatter, RT-01 and 14 unique cases checked. [Review](docs/research/SKILL-CUR-01.md). No actual curriculum modification, learner assessment, new scale, Evals run, human validation, activation or new paid dependency. Five Skills drafted, next Learning Content Design.


## 2026-12-09 — Workstream 11 longitudinal measurement and case-study preparation
Stages 5–6 process approved. Proposed [stages 7–8](docs/feedback-longitudinal-retrospective.md) reuse curriculum C/CF and existing human gates, separate completion, competency and effectiveness, track coverage and support rather than averaging ordinal levels. Case-study evidence distinguishes planned, implemented, technically verified, observed and measured outcomes. Proposed four-condition AI/knowledge/Skills comparison only where isolation feasible, coordinated with 01/10 Evals; no tests run here. Private records and identifiable anecdotes excluded from public publication. Preparation complete only after owner approval; actual pilot, calibration, private storage approval and delayed evidence remain pending.


## 2026-12-09 — Workstream 01: stage 17.6 SKILL-LCD-01
- Authored Learning Content Design v0.1.0 draft, lesson workflow and 15 candidate Evals. Used approved four lesson types and content templates, LS knowledge, actual pilot material, KB-01/source review, RT-02 and current QA findings. Emphasized Hebrew-first original explanations, professional reasoning, meaningful visual comparisons, task-specific media, verified tool instructions, support/transfer and author/learner view consistency. No protected translations or private assessment keys; current 06 criteria and time budget preserved. Re-fetched four files: 58 relative links found, eight sections, frontmatter, RT-02 and 15 unique cases checked. [Review](docs/research/SKILL-LCD-01.md). No actual lesson changes, model Evals, human validation, accessibility/learner tests, activation or new paid dependency. Six Skills drafted; next Practice & Assessment.


## 2026-12-09 — Workstream 11 planning closure
Owner approved stages 7–8. All eight planning stages complete; stop expanding metrics before evidence to avoid unnecessary overhead. Use existing P01–P06 readiness, private records and human calibration; no pilot run or empirical results. [Longitudinal and retrospective plan](docs/feedback-longitudinal-retrospective.md) v0.2. Resume with readiness review and actual pilot evidence, then delayed retrieval and targeted improvements. No automatic cross-chat action or publication of individual evidence.


## 2026-12-09 — QA review cycle and pilot readiness checkpoint
Workstream 10 recorded QA-R02–R08 and 28 findings; scoped retests closed QA-0004/0006, not full pilot gates. Static verification 30/30 relative links, 8 illustrations/mockups; no actual accessibility or learner test. Independent inspection of GitHub CI distinguished initial successful foundation run from failed component bootstrap on later head. Lesson for process: distinguish documentary evidence, implementation evidence and learner outcome; review remediation rather than accumulating findings. [QA-R08](docs/qa/review-reports/QA-R08.md) prioritizes existing readiness gates, not new scope. No pilot, merge or publication approval.


## 2026-12-09 — Workstream 01: stage 17.7 SKILL-PA-01
- Authored Practice & Assessment v0.1.0 draft, assessment workflow and 16 candidate Evals under DA-006. Used methodology, current public assessment-pilot, ASSESS-01/MEASURE-01, QA-R08, selected LS KB, templates and RT-03. Preserved task-specific evidence, CF/K/S/L, 0–3 proposed anchors and uncalibrated cut score, G0–G6, M01-U02 300 minutes/CF3/S4/no Figma, matched baseline/post comparison, incomplete vs incorrect evidence, R03/R04 distinct, critical flags and human decisions. Private live assessments and learner evidence not accessed or published. Recognition/AI assistance not competence. Re-fetched four files: 61 relative links found, eight sections, frontmatter, route and 16 unique IDs checked. [Review](docs/research/SKILL-PA-01.md). Seven draft Skills and 95 candidate Evals; no actual behavioral runs, calibration, official validator, runtime activation, QA closure or new approved decision. Next stage 18 integration and evaluation, coordinate unresolved QA-0008–0012; pilot readiness remains separate.


## 2026-12-09 — Workstream 01: stage 18.1 SKILL-SYSTEM-01
- Reviewed seven draft instructions, supporting references and Eval catalogs against current decisions, methodology, QA-R03 and retrieval policy. Combined call exceeded tool cap, completed in three batches: 21 files, 217 relative link occurrences, no missing target, 15 directed inter-skill links without direct cycle, 140/147 instruction links outside own package, 95 unique not_run cases. No measured load or behavior. Identified lead-role overlaps, broad context-load risk, inconsistent repo fallback and stale EV-UIDS-12 premise. Patched fixture to approved TECH-06 (stable ID, history retained), created [shared coordination proposal](skills/coordination-contract.md) and manifest link, [audit report](docs/research/SKILL-SYSTEM-01.md). Re-fetched changed files, 36 links checked/no missing targets. Kept all seven v0.1.0 SKILL.md unchanged; contract not yet integrated/activated. No QA closure, approval, source promotion, runtime install or new scope. Next 18.2 claim metadata and source locator review; QA-0008–0012 open.


## 2026-12-09 — Workstream 09 component bootstrap
Run 48381673626 failed initialization alias checks; isolated CLI cwd fixed. 48382030048 built successfully but Ubuntu latest lacked browser system packages; pinned Ubuntu 24.04. 48382420090 exposed axe contrast failure; 48383583666 retained artifacts and identified four buttons during dark transition (1.31–1.75:1). Hypothesized interpolated colors; removed button color transitions while retaining transform/shadow. 48385294552 passed both browser tests and clean lockfile install/build, recorded source at 34da27f. No accessibility rule disabled. Updated routine CI to npm ci and pinned OS; retest pending. Lessons: retain failure artifacts early, pin environment and lockfile, distinguish transient visual states from static token values. Six components and Tabler verified; no complete visual/keyboard/screen reader audit or deployment.


## 2026-12-09 — Workstream 01: stage 18.2 KB-METADATA-01
- Compared all 300 indexed claims against 19 actual original claim-bearing files; split audit into two batches to respect tool call limits. 300 unique IDs, original type/epistemic/confidence/path/line/reference/approval preserved, all in_review. Distinguished 91 true missing confidence fields from extraction errors, 190 literal canonical types, 63 provisional synonym mappings, 47 unresolved classifications. Preserved four scoped confidence qualifiers. Traced 21/22 originally empty reference arrays to existing R candidates via local source context/aliases, one to exact GOV.UK candidate URL; retained E04 as workflow-only reference, unresolved candidates/related versions for 03. Checked 20 primary source URLs: 17 returned relevant page/header, R246 alternate same-work abstract accessible, R249/R252 inaccessible; R247 corrigendum found, effect not established. Selected exact passages rechecked, no full corpus appraisal/rights clearance. Created two optional audit overlays and [audit report](docs/research/KB-METADATA-01.md), appended [retrieval contract](knowledge/index/README.md); re-read four files and verified 13 links, all 300 IDs and original source/index/registry/alias blob matches. No source registry or original evidence edits, no confidence inference, no promotion, no QA closure. QA-0008/0009 open for 01/03/10. Stage 18.3 runtime/dependency evaluation setup next; P01 remains scoped to pilot.


## 2026-12-09 — Workstream 09 navigation foundation
Verified locked regular CI run 48385942548. Read PRD and 08 interaction architecture/wireframes; chose minimal hash routing without additional dependency to suit static hosting, stable global navigation plus contextual RTL sidebar, responsive disclosures, heading focus and unknown-route recovery. Kept verified component gallery in development-only candidate route; no course draft imports. Added navigation browser regression test and moved existing tests to gallery route. Code committed through 76d0240; new tests pending verification. Provisional labels and shell visuals not a final design; actual hosting/base-path, keyboard/screen-reader and user validation remain open. No merge, deployment, private data, or scope expansion.


## 2026-12-09 — Workstream 01: stage 18.3 EVAL-SETUP-01
- Reviewed current official Codex/ChatGPT plan, native skill discovery, non-interactive CLI and Agent Skills specification. Chose proposed local Codex within included usage over new paid API or assumed personal ChatGPT Skill installation. Checked environment: Node/Git available; Codex/skills-ref absent, direct GitHub DNS unavailable. Created [evaluation protocol](evals/README.md), pinned [seven seed fixtures](evals/fixtures/first-wave.json) (20 configurations/40 maximum runs, selected 3 four-way comparisons), [fixture preparation script](evals/tools/prepare-run.mjs) and [run-record template](evals/results/run-record-template.md). Verified pinned commit/tree and 54 regular blobs via connector, condition file sets exclude evaluator catalogs/unauthorized Skill or KB files; shared policy/neighboring knowledge and tool limits explicitly confound pure isolation. Local synthetic test: Node syntax, four condition sets and six rejection cases passed; first upload quoting error corrected, published script blob matches local tested bytes. Virtual native layout checked 14 files/199 links, no missing paths, no actual installation. Four new files re-fetched and 9 links checked. No model calls or account auth used, no new paid dependency or public CI secrets. Actual workspace/runtime isolation, discovery, official validator, full Evals and human review remain open. Next first matched A/D run, stop before additional charges. No gate/QA closure or pilot dependency change.


## 2026-12-09 — scheduled CI verification
Verified navigation run 48386760404 (3/3 tests passed at 19:31 UTC), PR #3 open draft, six generated component source files and committed dependency lock. No code correction needed. Existing navigation work preserved. Component integration monitoring objective fulfilled; no merge, release, or claim of full accessibility conformance.


## 2026-12-09 — Workstream 01: stage 18.4 EVAL-SMOKE-PREFLIGHT-01
- Re-read current evaluation protocol, actual case and pinned files. Checked current tools and local Node/Git; Codex not present and git ls-remote failed DNS, so independent model execution unavailable. Fetched all 17 selected files at actual pinned commit and matched manifest blobs. Inspected UXP product-workflow.md and found original case duplicates worked example numbers/outcome; treat as rehearsal, not evidence of transfer. Created [pre-registered six-critical-criterion rubric](evals/protocols/EV-UXP-04-smoke.md), [distinct TR-UXP-01 fixture](evals/fixtures/uxp-transfer.json) with permission change/unknown results, [blocked preflight record](evals/results/EV-UXP-04-preflight.md), updated evals README. Re-read four files, 21 relative links/17 transfer blob references, rubric hash and input checked, evaluator-only rubric excluded by file selection. No actual model output, scores, model invocation, human review, spend, approval or native activation; seven Skills unchanged and 95 original cases not_run. Need authorized existing Codex execution for actual comparison; do not use this authoring conversation as baseline. P01–P06 separate.


## 2026-12-09 — Workstream 09 content foundation
Verified navigation run 48386760404 (3/3). Read TECH-02, approved authoring templates and CONTENT-01. Chose narrow JSON transport contract as a candidate, not a new authoring format; synthetic DEMO IDs, version/status, kind, parent integrity and strict fields, separate release validation mode. Added text-only safe Markdown subset without HTML injection and integrated synthetic unit/lesson/practice into shell. Added negative validation cases and rendering regression; commits through b6a6ade, CI not yet verified. Actual release gate, full Markdown parsing/media/link support, canonical ID/objective/reference mapping and publication review remain outstanding; no actual course content imported. Existing root content unchanged. No new dependencies, storage or deployment.


## 2026-12-09 — Workstream 01: stage 18.4 EVAL-CLOUD-ATTEMPT-01
- Owner reported Codex task complete. Located [actual attempt record](evals/results/EV-UXP-04-smoke-attempt.md) on main, commit 40fdbcc3a03348f87a93a529aae98488a70fcd3e, blob e3fa888bc53072b34c1f63abb26cfef20a263a64. Compared all 17 reported blob IDs and A/D membership to pinned first-wave manifest; exact match. Real fixture preparation reported successful in Cloud; nested app-server could not start (SQLite/read-only filesystem and socket permissions), no model calls, access isolation not verified, no scores. Distinguish successful preparation from behavioral Eval. Avoid repeated nested Cloud attempt; propose supported local environment or clearly limited fresh-session qualitative review, no sandbox bypass or paid service. Continue unrelated pilot work. No version, scope, QA closure or approval change.


## 2026-12-09 — Workstream 09 release preflight
Content run 48396169589 built but Playwright Node JSON import required attributes; switched test fixture loading to readFileSync, run 48396575004 passed 5/5. Implemented strict published-only preflight with exact ID/version and approval references, rejects empty catalogs, duplicates, stale/missing approvals, extra fields and nonpublished statuses. References are traceability only, not authenticated approval. Vite release mode deliberately fails until separate approved export/entry and route integration, CI asserts exact block and retains diagnostic files. Ordinary build remains dev fixture artifact, not safe to publish as course. Tests use artificial in-memory records, not real approvals. Through e1ce0ce, CI pending. No dependencies, merge, deployment or changes to authoring sources.


## 2026-12-09 — Workstream 01: QUAL-01
- Owner agreed to continue after Codex Cloud blocker. Actual in-context documentary walkthrough on pilot L03: read current author/learner versions, relevant Skills/coordination, original HF/UR claim rows, KB-01, CONTENT-01, actual 06 rubric and QA register. Found prior satisfaction wording recommendation still outstanding, author media description stale relative to learner links, and potential HF-06 traceability refinement; preserved O03/O04, R03/R04 and 35 minutes. Documented [scoped recommendations](evals/results/qualitative-pilot-walkthrough-01.md), no lesson/rubric edits or QA closure. Prepared [fresh-chat procedure](evals/protocols/qualitative-chat-v0.1.md), separate A/D prompts with same task and 7/17 pinned paths, no evaluator files. Re-fetched four artifacts: 22 links resolve, manifests match, task identical. No separate model sessions available through current tools; no fabricated answers or scores, no claim of controlled/native validation. Qualitative samples need actual independent chats, human review remains required. All formal Evals not_run; no new payment or scope change.


## 2026-12-09 — Workstream 09 Markdown rendering
Verified release preflight 48397137876 (7 passed, intended release block). Reviewed official react-markdown and remark-gfm documentation; selected pinned OSS parser rather than custom parsing. Candidate workflow d22fa7b installs locked versions, replaces minimal renderer, adds GFM tables, local synthetic SVG registry with alt, explicit HTTPS/hash link allowlist, skips raw HTML and rejects remote images, adds 320px/axe and negative browser checks. Read-only verify then scoped record to unchanged dev branch only. Pending verification; new dependencies not yet recorded. Real asset manifest, source approval, authoring adapter, full manual a11y checks and release entry remain open. No deployment.


## 2026-12-09 — Workstream 01: SKILL-REV-01
- Inspected all seven draft triggers, context, fallback and gates with shared coordination and task routes across eight manual scenarios. Found shared contract not directly linked by any Skill and inconsistent missing-repo guidance. Updated all seven SKILL.md to v0.1.1 with one shared paragraph and role-specific clarification, retained in_review. UXP initial write UNKNOWN; re-fetch/retry succeeded. Compared all seven current files with pinned v0.1.0, exact reconstruction after removing added paragraph/version change; 154 relative links checked with zero missing targets. Updated manifest, created [revision report](docs/research/SKILL-REV-01.md); clarified earlier authoring reports are structural only and earlier external specification retrieval is not established by surviving evidence. New version not tested by old pinned fixtures. No actual model runs, independent review, activation, new fee, source/QA closure or release. Formal comparison remains blocked; proceed to limited-use handoff rather than expanding documentation indefinitely.


## 2026-12-09 — Workstream 09 local progress
Verified Markdown run 48397705651 and record job (8 passed; 011cfa2). Implemented isolated demo-only progress namespace and v1 activity record contract, strict parse, explicit self-reported completion, current-version counts, historical indication, missing/unavailable/corrupt state and no silent overwrite. Storage compares expected raw value before write and reads back; storage events refresh other tabs, but localStorage lacks atomic compare-and-swap, so simultaneous races remain possible. Tests cover idempotence, version mismatch, malformed data, stale writes, denial/quota, reload and preservation. Through d87fb99; CI pending. Only activity implemented, not feedback/competency/recognition/goal, import/export or migration; no personal data or deployment.


## 2026-12-09 — Workstream 01: stage 19 SKILL-01
- Prepared [limited draft-use handoff](docs/handoffs/SKILL-01-draft-use.md) covering 00–11, actual read/claim traceability, proportional retrieval, no-repo fallback, existing source/QA ownership, privacy, maintenance triggers/cadence from DA-006 and remaining blockers. Linked it from README, AGENTS and skills/README to make discovery practical without assuming automatic sync or installed Skills. Re-fetched four files and verified 73 relative links, 12 workstream rows, current blobs, no native discovery directory. No edits to Skill/KB claims, source registry, curriculum, assessment or QA gates. Decision to prioritize actual use/targeted pilot evidence rather than more theoretical documentation; foundation delivered, formal evaluation/approval deferred, all 95 original cases not_run. No automatic learner feedback, credentials, new service or spend. Handoff is in_review; no release.


## 2026-12-09 — Workstream 09 backup and recovery
Verified progress CI 48398456212 (12 passed, release blocked). Added versioned demo JSON backup envelope and manifest version, strict validation and size cap; local download, preview of incoming/current/add/change/remove counts, cancel and explicit replacement. Corrupt raw data may be downloaded before deliberate restoration; normal activity writes remain blocked on corrupt records. Compared raw snapshot at confirmation to reject stale preview; storage events refresh snapshot, but no atomic cross-tab guarantee. No automatic merge, cloud or encryption. Tests cover malformed/unsupported files, cancel, confirm/reload/export, corrupt recovery and stale/quota cases. Through 8b650c9; CI pending. Demo only; migration and real progress schema pending. No publication.


## 2026-12-09 — Workstream 09 evidence domain
Verified backup run 48399239601 (16 passed). Reviewed D24 gamification, 04 QA feedback semantics and 06 draft assessment. Added pure domain functions: required feedback vs missing report, version-aware historical state, separate explicitly learner-reported mentor outcomes, explicit artifact evidence and one recognition per stable demo rule. No completion-based competency, no real rule or new scoring. Tests cover these distinctions and duplicates. Through ad40c1c; CI pending. Deliberately did not modify persisted v1 data/backup before schema migration and rule coordination. No goal persistence, UI integration or deployment.


## 2026-12-09 — Workstream 09 progress migration candidate
Verified evidence CI 48401358125 (19 passed). Added strict demo v2 parser and isolated migration from v1, preserving recorded activities without inventing feedback, competency or recognition. v2 retains activity/content versions; no duplicate awards by rule. V1 backups converted in memory; v2 backup includes all four domains and preview explicitly counts removed evidence from older backups. Tests cover malformed and future formats, provenance, duplicates, historical records, backup roundtrip and unknown local data. Through 6a87c3e, CI pending. Existing v1 storage untouched. Legacy malformed IDs accepted by v1 may be rejected by v2 rather than discarded; previously overwritten history cannot be reconstructed. Live migration, rollback, registry validation, UI review and actual rules pending. No merge/deploy.


## 2026-12-09 — Workstream 09 demo v2 integration
Verified v2 candidate run 48405419301 (24 passed). Activated v2 under a distinct key; old v1 key never modified, legacy data readable in memory and explicit migration required before new activity writes. Exportable legacy copy before migration; stale snapshot comparison checks both keys when v2 absent; quota failures tested. Backup panel accepts v1/v2 files, previews every domain and warns that old backups remove newer evidence, unknown counts remain unknown. Existing v1 unit tests retained, browser tests use v2 namespace. Through 3ee2b85; CI pending. No real assessment or achievement inputs; localStorage remains non-atomic across tabs, backup not authenticated/encrypted. No deployment.


## 2026-12-09 — Workstream 09 demo evidence vertical slice
Verified v2 storage CI 48406263632 (27 passed). Checked current high-fidelity V2, candidate design tokens, ASSESS-01 and gamification. Implemented one synthetic task registry and separate learner-reported feedback, mentor outcome and artifact report, persisted via v2 save; no reward from completion alone, one stable demo rule, read-only status panel in progress. Reports explicitly simulate development only, no transmission/verification. Demo requires completed task for report inputs; this is not a real eligibility/assessment rule. Added end-to-end independence, reload and provenance test. Through 41db8bf; CI pending. No actual production achievement criteria or assessment, no final UI adoption, no merge/deploy. Next: review actual components with 08, remaining formative interactions, canonical content adapter and static/release QA.


## 2026-12-09 — Workstream 09 formative interactions
Verified evidence CI 48407256681 (28 passed). Read high-fidelity V1 and LEARN-01; implemented fictional optional closed check and recall cards as separate version-matched fixture, strict field/ID/answer validation, existing radio and button components, explicit answer check, explanatory retry, reveal/hide and card navigation with heading focus. No independent exam keys or scoring, no storage/progress effect, no new compulsory task; actual pilot uses authored open self-checks and remains gated. Tests cover malformed/version mismatched data, wrong/correct/retry, recall reveal, no persistence, 320px and axe. Through 4b493b6; CI pending. No dependencies or deployment.


## 2026-12-09 — Workstream 09 glossary and reference flow
Verified formative CI 48407879712 (30 passed). Read current FR42–45/49 and high-fidelity V2. Added separate fictional glossary fixture, strict IDs/versions and related lesson validation, normalized Hebrew/English and declared aliases, subject filter, no-result/clear and stable term deep links. Contextual lesson link captures in-session scroll position and restores focus/position on return; direct term entry works without progress or prerequisite. Reused existing button/tokens, native search/select. Tests cover invalid data, bilingual matching, no-result/clear, deep link, reference return, no storage mutation, 320px and axe. Through 379b659; CI pending. No full-site search, persistence of query/unsaved recall state, real glossary or production navigation taxonomy. No deployment.


## 2026-12-09 — Workstream 09 journey and next action
Verified glossary CI 48408573398 (33 passed). Reviewed FR01–09, FR30–49, FR51 and BR06. Added demo journey state/summary and candidate recommendation order: missing history manual choice, inaccessible/legacy recovery, explicit in-progress core activity, revision, next incomplete current-version core, pending feedback, review. Waiting feedback does not block other work. Planned/optional entries excluded from denominator in pure logic tests; actual demo only two core activities. Home/path/unit/progress reuse same records, explicit start writes in_progress, no auto-completion on visits; manual flexible goal guidance without saved field or penalty. Tests cover historical state, optional/unavailable denominator, missing data, resume, next action, 320px and axe. Through 39d8123; CI pending. Not final pedagogical priority or true last position; no actual curriculum/prerequisite registry, final UI or deployment.


## 2026-12-09 — Workstream 09 design foundations integration
Verified journey CI 48413092849 (35 passed). Reviewed DESIGN-02 and candidate semantic table from 08. Updated actual CSS variables and Tailwind aliases, separated decorative border from input, muted surface from text, explicit primary hover and semantic status pairs, 8px button corners / 12px panels, default 44px button, responsive wrapping, 18/17px reading and constrained reading container. Existing shadcn Base UI components retained; native journey progress remains, not a second library. Added gallery status specimens and two tests for computed roles/geometry/axe, 5 routes x 3 widths x 2 modes and 8 screenshot outputs. Through 90eccb7, CI pending; screenshots not inspected. Arial retained pending font license/loading verification. No original logo/art transfer or alteration; coordinate 08 authorized asset master, final design, theme preference and full accessibility review. No release authorization or deployment.


## 2026-12-09 — Workstream 09 design shell refinement
Reviewed actual CI 48414261445 logs: build and release block succeeded, 36 tests passed, one failed on equivalent shorthand CSS color string; 30 route/width/theme combinations passed. Artifact 16338717685 uploaded; screenshots not yet visually inspected. Normalize three-digit hex in token assertion, retain expected exact color values. Added RTL breadcrumb orientation, unit label, responsive header grid and Escape focus return for both mobile disclosure controls, one open at a time; two browser regressions. Through c5b8a3a; CI pending. No logo/art replacement, font change, final grouped curriculum, new dependency or deployment. Exact layout remains 08 review candidate.


## 2026-12-10 — Workstream 09 shared learning UI
Verified shell CI 48414944812 (39 passed). Implemented reusable learning compositions in LearningUI.tsx using existing shadcn Alert and button variants, Tabler icons, semantic CSS variables and native progress with real counts. Applied to journey cards, feedback/competency labels, knowledge-check notice, recall card and save-error message. Status always includes text, unknown progress does not invent a percentage. Native progress retained for exact denominator semantics. No new dependencies or data changes. Added both-theme 320px and axe regression through fc8613a; CI pending. Remaining: inspect actual screenshots, approved logo/art and font transfer, complete high-fidelity compositions and independent review. No deployment.


## 2026-12-10 — Workstream 09 screen composition
Verified shared UI CI 48417012160 (40 passed). Rechecked DESIGN-02 and high-fidelity V1. Reused journey/status/action primitives in responsive home and activity layouts, quiet article and objective panel, moved explicit completion below formative practice and next navigation below task evidence. Completion remains available without a mandatory quiz; no new content or assessment requirements. Added browser layout/DOM order and axe tests through f573469; CI pending. Structural candidate only, no approved logo/art transfer or font verification, no screenshot visual review yet, no deployment.


## 2026-12-10 — Workstream 09 remaining screen compositions
Verified composition CI 48418148845 (42 passed). Added fieldset/legend grouping for external feedback, competency and artifact reports, read-only evidence summary before storage/backup controls on progress when ready, recovery first for missing/legacy/corrupt/unavailable, shared warning/error notice in backup and clearer upload/preview, glossary grid and responsive filters with meaningful no-result state. Retained existing save/restore behavior, no new assessment or recognition rules. Added order, interaction, reflow and sampled axe tests through beab1df; CI pending. No original asset or font integration, visual inspection or release. Exact layout awaits 08 review.


## 2026-12-10 — actual application review
Verified 44 tests and obtained artifact 16340458511. Visual review revealed primary action link foreground matching background in both themes despite passing prior axe; explicitly set foreground and hover color, aligned brand eyebrow, added computed contrast regression and 20-screen capture. Local preview blocked by browser administrator policy; CI verification pending through 621d600. Created TECH-07 review handoff; no closure of visual/QA/release gates.


## 2026-12-10 — Workstream 09 visual review follow-up
Direct CTA test found transient dark theme contrast failure (44/45 passed; 4.01:1). Restrict action link transition properties, preserve threshold. Downloaded artifact 16342826455; inspected contact sheets of all 20 actual screenshots. Settled CTA visible; native upload control English in Hebrew app, replaced with Hebrew button, local filename and empty state, retains native OS picker/preview/confirm and focus on cancel. New keyboard/long filename/cancel test through 7dfbf5c, CI pending. Original hifi V2 attachment located but raw-file access denied; original asset master not transferred or verified. No public asset upload, release or visual sign-off.


## 2026-12-10 — three-step readiness and verification
Rechecked failed picker CI (45/46, CTA passed), retained actual native input with Hebrew overlay and focus; 46/46 confirmed. Verified Noto Sans Hebrew Variable OFL-1.1 from Fontsource and pinned trial build with local font and original license, 47/47 passed. Inspected six trial screenshots; applied exact artifact lock entry, actual font import and license prebuild, permanent font test; integrated run pending. Read latest QA-R07/R08, LEARN/CONTENT/ASSESS handoffs; created TECH-08 with independent review requests (not sign-off) and asset blocker. Added 12-slot 300-minute planning metadata, narrow published-only three-lesson candidate adapter and tests; 48/48 confirmed prior to font integration. No actual content copied, private keys, new pedagogical gate or deployment. Real version/hash approval, full export/routing and P01–05 remain open.


## 2026-12-10 — Workstream 09 data-driven learning engine and states
Verified integrated 49/49 baseline. Replaced hardcoded routes/shell selection with catalog index, preserved three demo paths, derived unit groups/next/related glossary by ID and version-bound formative check. Added second-module pure regression and explicit learning-plan candidate validation (availability/core vs support/enrichment, preparation, feedback). Open question comparison/retry is optional and transient, no semantic grade. Advisory preparation not a gate. Goal local separate fixed-choice preference, not included in progress backup/reset. Confirmed reset only ready current snapshot, preserves legacy V1/goal; future parseable bounded versions protected from overwrite. Intermediate 48/49 native Enter chooser flaky; 54/54 verified twice, latest of those uses native Space. Final metadata validation through ce8030a, CI 48430110663 pending. TECH-09 records exact evidence and open scope. No real pilot approval or deployment.


## 2026-12-10 — Workstream 05: freeze pilot delivery candidate
- Owner requested completing pilot. Reviewed QA-R08, KB-01, QUAL-01 and assessment v0.3; applied narrow wording changes to L02/03 author and learner, clarified satisfaction vs UX, omitted assumed speed, added R014/CL-PD-01-003 and scoped HF-06/UR traceability, documented actual lesson visuals. Linked 06 public practice-screen anchors; retained existing sequence and budgets per ASSESS-01. No change to rubric or curriculum.
- Generated standalone HTML with CSS embedded and all 8 original visual examples and public practice texts, no live keys, no external assets. Commit f4f8cacd319a04f9d84b4bfe2d13436d2854d607; read back exact blob 39dcecc8cbcbe918e0120718bb1d4bcc3ef77b48. Static checks 17 unique IDs/32 internal links/0 missing, 13 tables, no detected author metadata. Direct browser-test container DNS to raw.githubusercontent.com failed; no rendered/AT tests or actual learner timing. [Delivery candidate](content/drafts/M01-U02/delivery-candidate.md) records pinned inputs and actionable P01–05 retest. HTML temporary delivery format, not application architecture. P02 author candidate complete, final independent review/approval and private human calibration pending; no pilot yet.


## 2026-12-10 — Workstream 03: verify sources against frozen pilot 0.2
Manually consulted KEM v0.1.1 draft and DA-006; matched nine frozen Git blobs, reviewed current author/learner text, glossary/practice and HTML asset markup. Reopened seven of eight learner links; NIST R165 direct retry failed, indexed and prior support retained; cross-checked ISO 9241-11:2018 official catalog and selected public HTML preview definitions, not full standard. Reviewed supplemental R014/R166/R167/R010/R048/R171/R174, rechecked publisher rights. Confirmed KB-01 wording/trace fixes, source support in scoped beginner teaching, no external asset dependency detected. Proposed R165 actual-browser retest or optional R010 replacement, R077 professional definition trace; no change to frozen artifact or registry. [RB-PILOT-SRC-02](sources/reviews/RB-PILOT-SRC-02.md). P01 remains joint approval, not a release decision; no legal clearance, full YAML/independent or actual accessibility/learner test.


## 2026-12-10 — Workstream 01: KB-PILOT-02
- Owner requested pilot source verification and asked whether Skills need explicit invocation. Read KEM v0.1.1 draft and actual 05 candidate 0.2, author lessons, glossary/practice, handoffs and relevant original HF/UR/LS claims. Reopened all eight optional learner URLs: R165 initial failure then successful trailing-slash retry; checked supplemental source sections, scoped pedagogical recommendations, current ISO catalogue and publisher rights notices. No full ISO or underlying empirical study reappraisal, actual learner-device access, browser rendering, private variants or calibration. Prior speed/satisfaction refinements incorporated. Created [exact-use review](docs/research/KB-PILOT-02-final-source-review.md), updated KB-01; no material contradiction identified. Recommend bounded approval pending 03 final rights/access and human/owner review, not P01 pass. Frozen HTML unchanged, no claim/source promotion, cost, native Skill activation, learner release or changed curriculum.

## 2026-12-10 — Stage 18.4 Windows smoke pair

Enabling the bundled Code Mode host restored model-side fixture reads. The operator preserved the initial A1 access failure, checked both boundaries before running the authorized pair and recorded the actual commands, outputs and usage. D1 read the draft and its overlapping worked example. [EV-UXP-04 Windows smoke pair](evals/results/EV-UXP-04-windows-pair.md)

## 2026-12-10 — Stage 18.4 transfer probe

Reused the Windows smoke configuration for one A1/D1 pair. Checked usage and boundaries before the runs and confirmed fixture reads in the event traces. Preserved both answers and recorded command failures, usage and preliminary rubric checks. [TR-UXP-01 Windows transfer probe](evals/results/TR-UXP-01-windows-pair.md)

## 2026-12-10 — Stage 18.4 transfer repeat

Reversed the run order and verified fresh fixtures, included allowance and blocked access to previous answers and scores. Preserved both original outputs and compared all four using the existing rubric. [TR-UXP-01 round two and comparison](evals/results/TR-UXP-01-windows-round-2.md)

## 2026-12-10 — TR-UXP-01 B/C supplement

Prepared B1 and C1 using a separate manifest with the original pinned input blobs. Verified quota and isolation for both runs. Compared original answers against the frozen transfer rubric and earlier A/D runs. [TR-UXP-01 B/C supplement](evals/results/TR-UXP-01-windows-bc.md)

## 2026-12-10 — TR-UXP-01 reverse B/C pair

Raised the supplemental repeat count to two and verified that prompts and pinned files matched the first B/C pair. Checked isolation and included usage, preserved both answers and summarized all eight runs using the frozen rubric. [TR-UXP-01 eight-run summary](evals/results/TR-UXP-01-windows-summary.md)


## 2026-12-10 — owner authorization: live development
Owner asked to view actual evolving app at stable URL and explicitly accepted public visibility without sharing link. Verified prior 55/55. Chose GitHub Pages automatic deployment only from passing dev/site-foundation checks, output dist only, subdirectory smoke and noindex/nofollow. Noindex is not access control. Scoped deploy permissions, no main merge, no draft/private data or official course release. Run 48546617892 pending; Pages settings disabled, owner needs one-time activation. TECH-10 records configuration and boundaries.


## 2026-12-10 — Live development deployment verified
Owner enabled GitHub Pages (GitHub Actions) and allowed dev/site-foundation in github-pages environment. Run 48546617892 attempt 3 deployed b6ac8ad9f82fce2b9fb53f9b4f2ca8abf2450ccf successfully (job 149158431798, reported success at 12:42:45 UTC), URL https://liyanok.github.io/design-academy/. Prior check passed 55/55 and subdirectory smoke. GitHub confirmed deployment; independent direct public HTTP/browser check not verified (web access unavailable). Public development site only; official course release remains blocked. Future passing development builds publish automatically.


## 2026-12-10 — Workstream 09 curriculum and flow
Owner confirmed first live site works. Derived public planning projection from canonical curriculum-detail v1.0 exact blob, verified 9/36/108/300 and 75/164/61 hours, rendered planned unit pages independently of synthetic demo progress. 57/57 + subdirectory smoke verified; older deployment cancelled by concurrency. Built strict hashed pilot package candidate (eight learner blocks plus unit, four external slot IDs only), no actual content/private exam keys. Resume now latest explicit current in-progress report, not precise scroll; added end-to-end revision/persistence test. CI 48550751852 pending; TECH-11 documents scope and open gates. No new pedagogical decision or official course publication.


## 2026-12-10 — DESIGN-03 verified brand integration
Read 08 handoff; branch design/verified-brand-assets now holds original files, resolving prior blocker. Reused exact Git blobs for five display assets in a single atomic dev commit 9ee5b5c; immutable master not bundled. Candidate header width 156/140px and original matching backgrounds, native decorative art on home and unit, recognition illustration only after current explicit artifact report. Added original digest and browser tests, expanded review to 7 routes, subdirectory smoke asset decode. update_ref did not show a workflow run; 95f6742 documentation commit triggered CI 48559115423. Prior 60/60 deployed; new CI pending. No new recognition/learning gate or final visual approval. P01–P05 unchanged.


## 2026-12-10 — structured lesson rendering
Verified prior 62/62 brand deploy. Added typed synthetic blocks, explicit local asset registry, accessible caption/description, image-error fallback and retry, comparison and self-check criteria, HTTPS-only optional source renderer. No new grading/pedagogical rule, actual content or approved resource import. Simulated error event tested; not a failed network request. CI 48560295071 verified 64/64 and deployed. Reviewed desktop contact sheet from 16413210291; repeated formative panels appear in nonlesson screenshots despite source and bundle route guard; added explicit route isolation test, final CI pending. No visual sign-off, actual P01–P05 closure or official release. TECH-13.


## 2026-12-10 — route correction verified and contextual navigation
Verified 65/65 and deployment after formative route isolation fix. Read current design handoffs; integrated native contextual learning/practice groups with current group open, state labels, previous activity and planned unit adjacency. Related glossary links grouped, keyed article; no changed reference return policy. Updated keyboard tests for actual disclosure interaction, added group/current/completion and planned cross-module tests. CI 48563113339 pending. TECH-14 records scope; P01–P05 and independent review unchanged.


## 2026-12-10 — Workstream 12 opened
Owner requested no manual backup transfer and approved ten-stage workplan. Compared managed providers; current documentation supports Firebase Spark and Neon free managed Auth/Data API as candidates, Supabase remains reserve because free pause and fixed Pro minimum. Reduced POC to portable minimal progress and authorization data, not full LMS, no raw personal data. Identified conflict, shared-device cache, revocation and role escalation risks; test before choosing. [Requirements](docs/cloud/CLOUD-01-requirements.md), [experiment](docs/cloud/CLOUD-02-poc.md). Documentary check only; no runtime result, real-data approval, billing or site change.


## Workstream 12 — CLOUD-03 reference harness (2026-12-10)
Isolated branch [experiment/cloud-poc-local](https://github.com/Liyanok/design-academy/tree/experiment/cloud-poc-local/experiments/cloud-poc) at 99a334a82e0842a87c5a41393a4c1b1c3334d632, pinned site baseline 6a8a0eb. Synthetic in-memory model + reproducible Node test script; identical function bodies executed in JS isolate: 11/11 passed (readback verified). Model evidence only; no C01–C14 provider pass, real auth, browser, durable queue, export/migration or cloud tests. Node 22 and Java 21 present in local container; no Firebase CLI/PostgreSQL, DNS to GitHub unavailable. Next prepare actual vendor-specific prototypes and use isolated CI/local execution if possible. No account, billing, site merge, live deploy, learner data or provider selection. No owner action required for reference preparation.


## Workstream 12 — CLOUD-04 local engine prototypes (2026-12-10)
[Isolated experiment branch](https://github.com/Liyanok/design-academy/tree/experiment/cloud-poc-local/experiments/cloud-poc) at 12689dbe795ebe9482549886a55aee77cd917278. Added Firestore atomic progress + immutable operation rules and six emulator test groups; local PostgreSQL RLS, restricted mutation function, eight assertion groups, strengthened mentor isolation with populated B. Branch-only CI (read-only permissions, no cloud credentials or deploy) added. At status check run 48590503997: pending/pending; run 48590400467: in_progress/pending; no verified engine pass. Container Node/Java available but no psql/Firebase CLI and npm registry inaccessible. SQL fixture identity is not a trusted JWT and must never be deployed as-is. Real Auth, Neon Data API, offline durable queue, resume, migration and C01–C14 remain untested; no account, billing, real data, provider selection or live site changes. Next inspect CI results and fix failures, then hosted preflight. Official Firestore rules/getAfter, emulator and Neon Data API access control referenced in branch README.


## Workstream 12 — CLOUD-05 local engine verification (2026-12-10)
Run 48590503997 at 12689dbe: both jobs success; logs verified 11/11 reference, 6/6 Firestore groups and PostgreSQL P01–P08 assertions completed. Prior run cancelled. Both candidates advance; no hosted C01–C14 passed. [CLOUD-05](docs/cloud/CLOUD-05-hosted-preflight.md) records evidence, limits and owner setup checkpoint for two separate free projects. No billing, private data, provider selection or site change. Hosted execution needs owner projects and secure vendor-specific harness.


## 2026-12-10 — accessibility and performance
Audited actual baseline artifact 16414415117, added lazy lesson reader with error recovery and original asset preservation. Measured initial candidate artifact 16424608682: main JS gzip-9 −26.35%; total raw dist slightly larger. Added focused browser matrix, keyboard and text-resize proxy; 72/72 initial Chromium passed, Firefox crash. Fresh-context harness first failed because AxeBuilder required explicit browser.newContext; corrected 1e8f75e. Independent performance step in 48591687651 passed, report read back from artifact 16427315561; actual medians and limitations in TECH-15. Current run 48592209411 pending, deployment remains gated. No new content, dependencies, paid services, or visual sign-off.


## 2026-12-10 — cross-browser isolation results
75/75 Chromium and all six WebKit focused tests passed, Firefox keyboard and text resize passed but axe partial-run crashed on demo unit in all four groups. Performance repeated successfully. Added per-case isolation and Firefox-only documented legacy scanner with explicit no-frame assertion (deprecated; track future upgrade). No rule exclusions. CI 48593260551 pending; candidate not live yet. TECH-15 records results and limitations.


## 2026-12-10 — supplemental preflight and recovery
Prior Firefox legacy mode did not resolve 12 course-route scan crashes; added regional diagnostic and plain functional flow without relaxing full matrix. Added synthetic package v2 supplemental manifest/asset bytes, source and glossary validation, route allowlist, unavailable-link text, inline image alt fallback and unknown-route recovery preserving local state. Atomic ae7ca94, CI 48595204442 build passed and browser checks pending. No actual content, new dependencies, cloud changes or release. TECH-16.


## 2026-12-10 — shared catalog and pilot QA preparation
Verified supplemental and recovery regressions (107 Chromium passes; 34 WebKit; 22 Firefox with 12 crashes). Firefox diagnostics narrowed to main region while ordinary navigation passed. Added real shared component examples with static states and no progress mutation, updated maintenance README and stale release wording, scoped prior tests to original gallery samples and added gallery regression. Extended diagnostic rule scan. TECH-17 includes PI-01–10 readiness checklist for real approved export; not run. Candidate a4a2f85 CI 48598226279 pending. No new design/content approval or deployment; cloud workstream 12 separate.


## 2026-12-10 — pilot rendering preflight and Firefox rule bisection
Verified prior catalog tests (108 Chromium, 34 WebKit, 22 Firefox) and performance; full scanner crash persists despite six individual rule scans passing. Candidate render plan uses same Markdown parser to verify reviewed page-associated assets/alt, links and raw HTML rejection, projects 9 public records and 12 ordered slots with external slots metadata only. Synthetic tests, no actual content/runtime import; candidate conventions require handoff review. Added bounded rule registry bisection and independent smoke execution while keeping all checks as deployment gates. 4fc06bb CI 48600173485 build passed, browser tests pending. TECH-18 records scope and no release authorization.


## Workstream 12 — owner sandbox setup checkpoint (2026-12-14)
Owner reported both test projects created. Verified current official hosted setup documentation and discovered provider plugins; connection and actual plan/region verification pending. [CLOUD-05](docs/cloud/CLOUD-05-hosted-preflight.md) updated with secure configuration sequence, notably no automatic Neon public schema grants. No hosted test, cloud configuration change, credential, real learner data, billing upgrade or provider selection. Local evidence unchanged.


## Workstream 12 — CLOUD-06 Neon hosted checkpoint (2026-12-14)
Neon Free verified, restricted Data API enabled for dedicated RPC schema only; four private RLS tables, two authenticated-only RPCs, JWT-derived membership checks. Catalog verified; five no-identity/anonymous/direct-access denial assertions passed via hosted SQL role simulation. Actual JWT HTTP and positive authenticated writes remain untested. [CLOUD-06](docs/cloud/CLOUD-06-neon-hosted.md). No real learner, provider choice, billing upgrade or live site change.


## Workstream 12 — CLOUD-07 Neon local browser harness (2026-12-14)
[Harness](https://github.com/Liyanok/design-academy/tree/experiment/cloud-poc-local/experiments/cloud-poc/neon-browser) isolated branch at 8b81535b454dbcdc30110bcea1bd1f878a3c3f7b. Added Hebrew RTL browser candidate with synthetic login/sign-up, 2 synthetic lessons, session-scoped read/save RPC, pending state, retry with same ID, stale/conflict retention, duplicate reread and signout guard. No endpoint/secret committed; local-only origin and explicit local config. Controller 7/7 mock test groups passed in JS isolate (readback verified), no SDK/browser/cloud execution claimed. CI build added; at check 49239716432 pending/pending. SDK version resolution and lock pending. Memory-only queue is not durable; offline simulated, no conflict resolution beyond stop, no resume pointer, real identity or positive hosted save yet. Next verify CI, pin package and lockfile, local browser execution with synthetic identities, explicitly assign opaque UID in private members, test real JWT requests and two profiles. No real data, external URL publication, new cloud writes or spend. No provider decision or C01–C14 closure.


## Workstream 12 — CLOUD-08 build verification and hosted execution protocol (2026-12-14)
Verified run 49239716432 success, logs inspected: all three jobs passed; Neon controller 7/7, Vite build completed; installed neon-js 0.9.0-beta and Vite 7.3.8. Direct versions pinned, [hosted protocol](https://github.com/Liyanok/design-academy/blob/experiment/cloud-poc-local/experiments/cloud-poc/neon-browser/HOSTED-TEST.md) added at 359cb62; transitive lock and repeat CI verification pending. Beta SDK flagged as maintenance risk. Actual browser/real JWT and positive cloud writes not run; no C01–C14 closure. Owner requested checking separate Firebase Codex conversation; accessible context and repository status/branches/PRs do not contain actual Codex report. Cannot verify Firebase project plan/access; request sanitized output, not repeat setup. No live site, provider setting, cost or personal data change.


## Workstream 12 — CLOUD-09 Firebase read-only evidence and setup proposal (2026-12-14)
Owner provided Codex Console report: Firebase Spark/no cost, no web app/Firestore/Auth provider; separate billing linkage not verified; plugin tools unavailable, browser available. [CLOUD-09](docs/cloud/CLOUD-09-firebase-setup.md) recommends regional London for synthetic trial only, explicit owner approval before immutable database creation, deny-all first; auth and restricted rule activation separate. Neon repeat CI 49240358090 succeeded. No hosted Firebase settings changed, no new cloud writes, no provider selection or production change.


## Workstream 12 — CLOUD-10 Neon hosted test runner preparation (2026-12-14)
Owner sent Firebase setup instructions to Codex; no outcome yet. Neon actual service metadata rechecked: expected HTTPS endpoints, no secrets disclosed, zero members/progress/operations; auth.user_id is native JWT-session extension. Container DNS cannot resolve neon.tech/npm/GitHub, so hosted browser calls cannot run here. Added isolated Playwright preflight and authorized-stage runner, plus no-config Chromium smoke in CI, commit 3e427da. Preflight creates only two synthetic identities and verifies no progress access before mapping; authorized stage checks save, reread in separate contexts, own progress isolation, simulated offline replay, not hostile HTTP. No real accounts, passwords, endpoints committed, no cloud writes this turn. CI 49242420039 in_progress/pending; no new smoke or hosted result verified. Next local Codex execution on separate worktree, preflight only then admin mapping, authorized stage. Actual direct API/JWT and remaining C01–C14 open; memory queue limitation unchanged. [Instructions](https://github.com/Liyanok/design-academy/blob/experiment/cloud-poc-local/experiments/cloud-poc/neon-browser/HOSTED-TEST.md).


## Workstream 12 — CLOUD-11 Firebase setup evidence and auth checkpoint (2026-12-14)
Owner supplied Codex report, verified repository file at [7cc3f589](https://github.com/Liyanok/design-academy/blob/7cc3f589f2b583c3932bb114102d77e348918d13/docs/cloud/CLOUD-09-firebase-setup-report.md): Spark/no cost immediately before setup, one Web app registered without Hosting, one default Firestore Standard Native in London europe-west2, Production deny-all rules inspected, scheduled backup off, no Auth provider. Separate Cloud Billing linkage and actual client denial unverified. London trial creation approved and executed by Codex; no production region decision. Proposed owner approval for Email/Password test only and two synthetic example.com accounts, no real identities, no permissions or rules changes until preflight results. Added [Firebase local auth checkpoint](https://github.com/Liyanok/design-academy/tree/experiment/cloud-poc-local/experiments/cloud-poc/firebase-browser) at 5e1ace1, config guard, two separate accounts/contexts, logout/relogin and guest/authenticated actual deny probes. CI 49244089400 in_progress/pending; no hosted Firebase browser results yet. Neon run 49242420039 all three jobs success and log marker confirms no-config Chromium fails closed; no hosted JWT/positive save verified. Both providers: run controlled auth preflight sequentially via Codex on isolated worktree; only after verified denial proceed with membership and scoped rules. No new provider settings, no credentials, spend, actual learner data, live site deployment or provider selection by this chat.


## Workstream 00 — management reconciliation and history preservation (2026-12-14)
Owner explicitly requested that superseded material be preserved for the eventual case study, and limited today's execution to stage 1 (management document synchronization and cleanup). No approval for new scope, release, provider or gate closure inferred.

**Before:** PROJECT_STATUS.md had grown into a chronological append-only record (80,477 characters at inspection). Its opening dated 9 Dec still said no website deployment, no installed Skills and early drafts; later entries showed development preview, approved planning baselines, frozen pilot materials, draft Skills, evaluation runs and cloud experiments. DECISIONS.md's open list still described stack/hosting and MVP prioritization as undecided despite subsequent approvals. README still called the curriculum preliminary.

**Preservation:** All previous journal text and dated decision entries retained. The full exact former status blob (52d5b9a1abdbc1fb1824e47c0958a8ad7066e34b) is retained at [docs/history/PROJECT_STATUS-before-2026-12-14.md](docs/history/PROJECT_STATUS-before-2026-12-14.md); use its [original pinned location](https://github.com/Liyanok/design-academy/blob/e70a806e1053ae22198c1fde020fade286edb73e/PROJECT_STATUS.md) to follow original relative links. Original [decision log](https://github.com/Liyanok/design-academy/blob/e70a806e1053ae22198c1fde020fade286edb73e/DECISIONS.md), [README](https://github.com/Liyanok/design-academy/blob/e70a806e1053ae22198c1fde020fade286edb73e/README.md), [AGENTS](https://github.com/Liyanok/design-academy/blob/e70a806e1053ae22198c1fde020fade286edb73e/AGENTS.md) and [journal](https://github.com/Liyanok/design-academy/blob/e70a806e1053ae22198c1fde020fade286edb73e/PROJECT_JOURNAL.md) remain accessible by immutable commit. No professional artifacts or evidence removed.

| Earlier state or proposal | Later documented change / evidence | Why retained |
|---|---|---|
| Six-week proposal, preliminary syllabus | D13/D15: 2–3 months, 9 modules/36 units/108 topics, 300 estimated hours; M01-U02 pilot | Shows evolution of training scope; no measured duration. |
| Initial seven-Skill architecture, no implementations | Seven drafts v0.1.1, limited manual handoff, eight Windows transfer runs (0 full passes preliminary); independent review pending | Separates implementation from validation and documents AI experiment limitations. |
| Initial 55 screened source items | Registry v0.19 recorded 293 R records and 97 mapped clusters; scoped pilot source review, not global validation | Shows research growth and distinction between coverage and evidence. |
| Pilot not written / modular HTML assembly initially failed | Frozen candidate 0.2 single HTML exists; private assessment package and alignment review; P01–05 not passed | Preserves iteration, failed assembly and outstanding QA. |
| MVP and stack/hosting candidates | D21/D24 approved product planning and engagement; TECH-06 stack approved; owner authorized ongoing development preview, not official release | Distinguishes proposal from approval and deployment from release. |
| Figma-first proposal | Code-first site workflow approved under TECH-06, Figma optional for implementation; remains a learning topic | Documents workflow tradeoff, not removal of design practice. |
| No deployed site | Development Pages preview deployed, owner confirmed access; last documented live revision 6a8a0eb; candidate 4fc06bb CI failed (run 48600173485 checked 14 Dec) | Demonstrates actual delivery and limits; no new live check or official course. |
| Local browser progress/manual backup as leading candidate | Owner requested account continuity; isolated Firebase/Neon trials, no provider decision. Firebase harness CI 49244089400 now success; not hosted access evidence | Explains emerging requirement and separation of POC from production. |
| Measurement plan and assessment ideas | Approved methodology and measurement planning, actual learner results and calibration absent | Prevents treating preparation as efficacy evidence. |

**Exact prior open-section wording (historical, not current instructions):**
> - Curriculum planning baseline approved (D15); actual workload, mentor estimate, scoring thresholds, library choice and evidence validation remain open. No measured outcomes yet.
> - Six-week baseline superseded by approved 2–3 month duration; 300 hours and weekly schedule are approved planning targets; actual durations and grading weights remain unvalidated.
> - GitHub Pages/static site and local browser progress with import/export are candidates; hosting and technical stack remain open.
> - Interactive exercises, quizzes, glossary, search and progress tracking need MVP prioritization.
> - Visual identity, component library, task-specific evaluation rubrics and actual content remain open; lesson template structure approved (D22).
> - Skill implementations and verified source catalog need separate review; architecture approval does not approve their contents.
> - Publication timing, pilot success thresholds and licensing of original project assets remain open.
> 
> Historical rationale: [PROJECT_JOURNAL.md](PROJECT_JOURNAL.md). Do not publish nonpublic information.

**After:** PROJECT_STATUS.md becomes a concise current snapshot with owner references, known readiness states and explicitly limited CI evidence. DECISIONS.md updates only its current open summary, README labels the approved planning baseline, AGENTS.md clarifies snapshot-vs-journal maintenance. The previous journal header describes initial creation context; later dated entries remain the chronology. Historical snapshots are immutable and not active instructions.

**Lesson / hypothesis:** Parallel workstreams accelerate delivery but an append-only status file can obscure authoritative current state. Separating snapshot from journal and retaining pinned evidence may reduce conflicting context; actual reduction has not been measured. Git history alone is insufficient as an easily navigable case-study narrative, hence the explicit reconciliation index and preserved full text.

**Limits:** Stage 1 only. No dependency mapping, weekly plan, new risk register, pilot execution, QA closure or technical changes. Checked two CI run conclusions; did not rerun tests, inspect new screenshots, validate hosted auth or audit every historical claim. Reconciliation is documentary, not independent acceptance of all workstream outputs.


## Workstream 00 — dependency mapping (2026-12-14)
Owner authorized one additional management stage after the status cleanup. Created [DEP-01](docs/dependencies.md) from the pinned management baseline 2d7934a5e9994c15296377adc03087fe4a3239ec and canonical LEARN-01/QA-R08/handoffs. The map distinguishes three tracks and records 11 dependency relationships, required evidence, receiving owners and all 13 workstream dispositions. The key distinction is that a standalone learning pilot need not wait for website completion, production cloud choice or formal Skill activation. P01–P05 remain required; P06 not run. Exact candidate review and human calibration can proceed in parallel; final independent QA and permission cannot be inferred from drafts. Website CI/visual and cloud/Skill validation have their own blockers. Broad source expansion, optional UI features and repeated general audits are lower priority recommendations, not cancelled scope. No tasks were executed by other chats; no new approval, gate closure, release, weekly plan or risk register. This is documentary dependency analysis, not a duration-based schedule. Prior journal preserved.


## Workstream 00 — pilot readiness execution plan (2026-12-14)
Owner requested the next management stage only. Created [PILOT-READY-01](docs/pilot-readiness-plan.md) from DEP-01, LEARN-01, QA-R08, CONTENT-01, ASSESS-01, SRC-01 and MEASURE-01. Verified current candidate 0.2 HTML blob 39dcecc8cbcbe918e0120718bb1d4bcc3ef77b48 against delivery record; no browser test or private assessment inspection performed. Plan translates existing P01–P06 into six coordinated actions, evidence requests, parallel preparations, human involvement and an explicit GO/NO-GO checkpoint. The prior plan of 300 net minutes and O01–04 remains unchanged. Candidate exists but is not cleared. Human calibration and final run permission cannot be replaced by AI; no estimated release date without availability or evidence. No actual gate closure, delivery, learner data, task dispatch to other chats, weekly plan or risk register. This preserves the distinction between preparation and validation for the eventual case study.


## Workstream 00 — weekly prioritization (2026-12-14)
Owner requested only the next management stage. Created [WEEK-2026-51](docs/plans/WEEK-2026-51.md) for 14–20 December on baseline e2434abad67e90890889242846818b9d44139be3, using DEP-01 and PILOT-READY-01. All 13 workstreams have a focused deliverable, stop condition and priority; proposed windows depend on actual evidence and availability. Pilot readiness takes priority over feature and research expansion; site and cloud can advance in parallel, formal Skill review follows available capacity. This is a management recommendation to reduce duplicate work and context/token load, not evidence of actual savings. Preserve explicit human calibration and GO permission. No task dispatch to other chats, schedule commitment, new approval, QA pass, learner release, risk register or comprehensive case study update. Previous journal content retained.


## Workstream 00 — risk management (2026-12-14)
Owner requested completion of the final two management stages. Created [RISK-01](docs/risk-register.md) against pinned baseline 0ce5695b7d465878b759747097006f5c2dfa5a7b and existing product risk/QA/DEP-01/PILOT-READY-01 records. Sixteen risks document likelihood/impact/priority (qualitative estimates), triggers, owners, preventative and contingent actions, and evidence needed for mitigation. Critical issues include premature pilot release, source/rights accuracy, uncalibrated assessment, privacy, accessibility and cloud isolation before real data. Independent site/cloud/Skill track risks do not automatically block the standalone pilot. Existing QA IDs, gates and approved decisions retained; no risk marked closed, no new product approval. Proposed weekly review is manual and does not run in the background.

## Workstream 00 — case-study consolidation (2026-12-14)
Created [CASE-01](docs/case-study.md), a draft synthesis of all workstreams from 8–14 Dec with a dated timeline, decision alternatives and rationale, human/AI roles, unsuccessful experiments, evidence index, intermediate measurements, provisional lessons, missing data and a future presentation outline. Preserved the full prior journal verbatim (before this append: 142038 characters) and earlier exact status archive. The case-study baseline has 342 tracked blobs, not a count of validated deliverables. Example quantitative evidence: eight transfer runs on one task yielded zero full preliminary passes; no independent blinded review. Status text reduction 80,477→7,451 characters at the earlier cleanup is measured text length, not measured token savings. Site preview and local/CI cloud checks not equivalent to official release or verified hosted security. No actual learner outcomes, new screenshots, presentation or formal public case-study approval. Future case-study updates require evidence, version, limitations and public-safe review; raw private results remain outside Git. Management stages 1–6 complete as documentation/preparation only; operational tasks stay with the workstreams and P01–P05 remain open.


## Workstream 00 — concurrent content changes during management commit (2026-12-14)
Initial commit 36adefd4cd554845d6c70b8a05f47ad43e9ca684 did not update main because another workstream advanced the branch to bfb3789604e24da22e2150953927044e10631438. Re-read the new base, preserved its content changes and journal, and integrated documentation only. The new learner HTML blob is 9df8bf1183b278f07bbf82bf0acab2023cbbf569; exact approved freeze/retest remains the responsibility of 05/06/10 and P01–P05 unchanged. The earlier case-study metrics refer to the pinned baseline 0ce5695b7d465878b759747097006f5c2dfa5a7b; no claim of a new release.

## 2026-12-14 — Workstream 05: R02 author integration, standalone v0.3 and browser preflight
- Prior current snapshot e70a806e / delivery v0.2 blob 39dcecc8cbcbe918e0120718bb1d4bcc3ef77b48: assembled, browser tests blocked by local DNS; 01/03 scoped recommendations on that version, no gate passed. Owner authorized independent progression within existing decisions; WEEK-2026-51 P0/R02 scope preserved.
- Actual re-read found duplicate practice-screen links (three pairs). Removed duplicates in Markdown and HTML and moved visual after scenario; replaced optional inaccessible-risk R165 learner link with R010 as proposed in RB-PILOT-SRC-02; R010 reopened public readable, no new learner claim or mandatory reading, internal definition evidence unchanged. Candidate v0.3 blob 9df8bf1183b278f07bbf82bf0acab2023cbbf569; L03 author v0.4; related input blobs pinned in [R02 report](content/drafts/M01-U02/delivery-candidate-v03.md). Recomputed 12 slots, 120/120/60; O01–04/R01–04; 17 glossary terms, 8 visuals; 17 unique IDs, 29 internal links/no missing anchors; no detected private/internal markers. R02 author-side check complete; 06 final confirmation pending.
- Local DNS still failed, so used isolated QA branch from bfb37896, workflow commit 73a747e3, run 49255544124/job 151536129862. Verified exact hash, actual offline Chromium at 1280/390/320, RTL, no document overflow, skip-link and practice hash navigation, first Tab, zero axe violations across all sizes; 24/24 assertions in retrieved logs. No publication/merge, new paid service, screen-reader or manual full keyboard/zoom/visual/target-device test; no WCAG certification. Independent QA P04 remains open; human calibration, exact-use delta and owner permission remain. No changed scope or approvals; P06 not_run. Historical 0.2 preserved in its report and Git.


## 2026-12-14 — Workstream 06: R02/R03 exact candidate and private preflight
Owner authorized autonomous continuation within approved boundaries; stop for human evaluation, consequential unapproved change, inaccessible dependency or actual blocker. Prior status snapshot ac05593f46fe890afd77eb2732f3d8e44455b23c recorded structural alignment and private kit only; ASSESS-01 prior blob 293f17d83b17d769af57acd8532853b214137a44. Rechecked weekly plan and candidate manifest. Current 0.3 HTML blob 9df8bf1183b278f07bbf82bf0acab2023cbbf569 differs from frozen 0.2 39dcecc8cbcbe918e0120718bb1d4bcc3ef77b48; actual comparison found optional source substitution, duplicated instruction removal, heading levels and version label, no changed task demand. 06 checks of four criteria, 12 slots/300 min, three practice scenarios and nine task prompts, table strings and private separation matched in scope. Six unchanged learner inputs verified. 05/00 to reconcile manifest and 10 to retest exact current candidate; no silent acceptance. Private HTML/Markdown pairs v0.3 and eight blind calibration case IDs inspected locally, exact data/prompts and matched conditions checked; six real Chromium viewport checks and two keyboard scroll checks passed offline with set_content. Direct file:// blocked by admin and public raw download blocked by DNS; no AT/full zoom/target-machine or public browser result. Convenience blind worksheet with rubric prepared privately; no ratings or live keys committed. [ASSESS-01 update](docs/handoffs/ASSESS-01-pilot-readiness.md), blob 1a5ef659d0fa631b2b98aeeaced2a59371b2d538. Manual draft Practice & Assessment v0.1.1 guidance, no activation. R02 alignment pass in 06 scope, P02 joint review pending; R03 human calibration now the actual stop condition, P03 not passed. P01/P04/P05 remain independent, P06 not_run. No new threshold, approved curriculum change, site deployment or real learner data.


## 2026-12-14 — Workstream 03 focused maintenance
Prior 293 R / 44 aliases and P01 in_review; owner authorized independent maintenance. R01 written and verified at 3ed791b8c148b65dca3bfc8508d47580f50fa21d; prior 0.2 and current 0.3 delta compared, 8/8 current optional source pages readable after retries; final manifest and human/network check pending. [RB-SYNC-02](sources/reviews/RB-SYNC-02.md): 8 reconciled aliases R294–301, R080 reprint relation verified. 301 unique IDs, 97 nonempty reciprocal coverage, 52 alias rows and exact normalized URL comparisons; full parser not run, DNS failure. Earlier multi-file write failed; focused report saved then maintenance. No new approved claims, learner hours, purchases or release.


## 2026-12-14 — Workstream 10: independent R04 retest and scoped closure
Owner authorized continued autonomous QA within approved scope; not new release authorization. Prior register blob 9e463bd1fad6962dd3578a2d67a8338a0b7861bb had 28 findings, 2 scoped closures; prior status blob 404364f7f853c5bcbef274bafee866abd18e335e identified remaining independent browser checks. [QA-R09](docs/qa/review-reports/QA-R09.md) reviewed exact standalone 0.3 blob 9df8bf1183b278f07bbf82bf0acab2023cbbf569 and actual 05/06/03 artifacts. Independently ran read-only isolated GitHub workflow at 88029686cab645f7b7a0c1bf4ae3564af8bd6e52 after local DNS blocked direct retrieval. [Run 49256347206](https://github.com/Liyanok/design-academy/actions/runs/49256347206) job 151538883004: 37/37 checks passed, including 51 tab stops per width, 15 non-skip anchors, keyboard table overflow and native 200% zoom (DPR 1→2, width 1280→640); no selected axe violations. Human visual/bidi/AT, target-device/network, private assessment review and calibration not verified. Nine public prompts and 29 internal anchors checked; 9/10 manifest input hashes match. QA-0029 truncated L03 hash and QA-0030 three h2→h4 jumps routed to 05 in the register; no edits to author deliverables. Retest exact archived status, eight four-condition transfer outputs (no full preliminary pass), component source/lock and actual CI, and code-first handoff supported six scoped closures 0002/0011/0023/0024/0025/0028. Register now 30 total, 8 closed in scope, 22 open. Firefox site accessibility failure persists; no site release, merge, new scope, learner data or formal pilot approval. P01–P05 remain open, P06 not_run. Preserve draft-vs-approved and automated-vs-human distinctions; retest corrected frozen version before decision.


## 2026-12-14 — Workstream 09, Firefox maintenance and design retest
Owner authorized autonomous continuation within existing scope, decisions and stop conditions. Reconciled latest project status, 0.3 standalone candidate, weekly plan and DESIGN-04. Previous 4fc06bb / run 48600173485 verified 110 Chromium, 34 WebKit, 24/34 Firefox, scanner crashes on isolated ARIA rules; no deploy. Upstream Playwright #43967/#44135 and Mozilla #2090055 identify a matching browser ARIA reflection defect fixed upstream. Isolated trial first run failed at diagnostic require of unexported manifest (lock generated and installed); corrected, run 49256721533 completed successfully: 110 Chromium, 34 Firefox without legacy mode, 34 WebKit, smoke/performance passed, no publish. Atomic dev commit 695f4b6 pins 1.66.0 with verified npm-generated lock metadata, restores full standard scanner, adds upstream regression, UX08-03 heading focus geometry fix, history/theme route regressions, 84 intended screenshots, fixes empty-src diagnostic warning in discarded preflight output. No changed rules, content scope, paid service or cloud integration. Prior artifact 16431478203 contact sheets reviewed (first 900 CSS pixels of 28 captures); no stale formative panels in first viewports, but independent visual signoff open. Integrated build/Chromium step passed at check, full run 49257577484 in progress; no new deploy claim. TECH-19 documents exact evidence, limitations and handoff. No P01–P05 closure or formal release.


## 2026-12-14 — Workstream 09 verified integration and live development deployment
Exact dev revision 695f4b6, run 49257577484 check success: 113 Chromium +35 Firefox +1 Firefox diagnostic +35 WebKit =184 passed; build, standard full axe matrix, subdirectory smoke, performance passed. Pages job 151545530823 reported success at 09:49:49 UTC. Downloaded artifact 16736012749, verified report and inspected 42 viewport captures (84 total screenshots) in both themes/3 widths/7 routes; heading outline compact and prior route contamination absent in reviewed viewports, 768px hero crop candidate for 08. Direct external site retrieval unavailable; CI deployment verified, not independent live HTTP/browser. TECH-19 records evidence. DEP06 automated gate passed for this revision; independent design/QA (DEP07), real approved export (DEP08), cloud choice (DEP09), human accessibility and standalone pilot gates remain separate. No change to curriculum, scope, budget or release authorization.


## 2026-12-14 — Workstream 06: first actual mentor calibration
Eight synthetic cases rated by mentor before comparison with existing anchors; missing rating collected separately. Identified ambiguity between competent and above-target evidence, absent vs unattempted evidence, observation vs proposal, and critical fabrication. Mentor requested consistent full prompts, separate response areas and simpler scoring descriptors. [Refinement proposal](docs/assessment-calibration-refinement.md) preserves existing objectives, time, criteria and proposed target; no new threshold or automatic grading. First round completed, P03 requires fresh-case retest and mentor confirmation. Exact private scores/keys not committed. Prior ASSESS-01 1a5ef659d0fa631b2b98aeeaced2a59371b2d538 preserved in history; no release or learner result.


## 2026-12-14 — Workstream 06: second human calibration and scale proposal
Three new synthetic cases independently rated before comparison with pre-existing anchors; 12/12 criterion decisions (including 2 not-assessed statuses), 3/3 flags matched. First round 20/32 criterion-range and 7/8 flag alignment; samples small and structurally similar, no reliability/causal claim. Clearer descriptors and visible scale helped in this session; mentor questioned level 3 utility. Proposed 0–2 attainment for introductory pilot with qualitative above-target strengths, alternative retain 0–3 if distinct instructional action justified. Preserve original scores and anchors privately; no changed active scale, threshold semantics, scope, time or release. Owner decision pending; revised private form/guide and final checks outstanding. Prior status e7b4d080e05209d484cd8e654d23af4213d37a37 and proposal 68175d5fac21ea2dca8b084f3fa48289052cff52 preserved. [Refinement](docs/assessment-calibration-refinement.md).


## 2026-12-14 — Workstream 06: approved pilot-scale implementation
Owner explicitly approved simplifying introductory M01-U02 to 0–2. Preserved historic v0.2/v0.3 scores and private files; above-target evidence becomes qualitative strength. Updated [assessment v0.4](docs/assessment-pilot.md), feedback model/checks and private v0.4 A01/A06 HTML/MD, mentor guide. Both same neutral response sections, exact scenarios/tables/prompts, manual offline TXT save including partial, no mandatory fields, no extra tasks/time. Six bounded Chromium viewport/structure/label/initial keyboard/partial export tests passed, ZIP integrity verified, 16/16 isolated local-target logic examples passed. Not production grading, full accessibility, target machine file access, actual learner outcome or empirical equivalence. Targeted human confirmation, target-device check and 05/04/10 coordination pending. Prior status 9ec2bbab5ddfb911780a0d4e532a5a4f7cd5ef11, assessment f6429a640bb790161e071a4424aef09bf123d2f4 and refinement e7cf19bcfa4e281fa7c6b812b4828642d23c28b1 preserved. No change to objectives/hours/target meaning, other units, gates or authorization to deliver. No private artifacts/keys/ratings committed. [ASSESS-01](docs/handoffs/ASSESS-01-pilot-readiness.md).

## 2026-12-14 — Workstream 03 source and freeze verification
At 82eb6a984cbf97ccbac14f66ca20eb7c9125e48c, v0.20 had 301 sources, 97 initial clusters and eight newly reconciled aliases. R01 covered the 0.3 delta. Full YAML parsing, fresh R298 body access and the L03 manifest correction were outstanding. A separate checkout and temporary Python environment enabled structural verification. Direct PMC access resolved the selected-section gap after challenge pages. Registry v0.21 keeps all approval levels unchanged. [RB-VERIFY-03](sources/reviews/RB-VERIFY-03.md) records six negative checks, M01 scope and eight local link checks. Corrected the L03 identifier only. Kept the original assessment pin to preserve reproducibility of the 0.3 freeze. The current assessment differs, requiring integration by 05/06. Independent retest, target access, human sample and approvals remain open.


## 2026-12-14 — Workstream 06: final focused human scoring check
One new synthetic response independently rated under approved pilot-only 0–2 scale; criterion ratings and critical-flag decision aligned with private pre-rating anchor, mentor reported improved clarity. Overall target decision differed on incomplete required evidence. Clarified existing all-core, three grounded pairs, complete non-provisional evidence, S4 and flag rule; distinguish quality on available pairs from completeness and supported revision from independent assessment. No changed threshold, new gate or automatic grade. Targeted mentor confirmation of decision rule pending, as are target-device and cross-owner reviews. Prior assessment 490f6e778c017cdfae90fb8abf8dfb0f0da7d094, status 973ec000f8466da8c50e6f3d2413135522b55d5b, refinement bbf8aeb55ac19e8a81e32ccffe8d6caffb3e5d11 preserved. [Calibration](docs/assessment-calibration-refinement.md) and [ASSESS-01](docs/handoffs/ASSESS-01-pilot-readiness.md). No real data, private key, individual ratings, reliability or release claim.


## 2026-12-14 — Workstream 06: mentor confirmation
Mentor acknowledged the local-target judgment error after the existing completeness requirement was explained. Human calibration exercise complete in reviewed scope; original discrepancy retained, no fresh blind retest or reliability claim. P03 remains open for target-device and coordination checks. Prior status 059ea84e2e862090ed6e261aa252ee47b74362dc preserved. No new decision, threshold or release.


## 2026-12-14 — Workstream 06: blind confirmation and remaining distinctness gap
Two fresh cases independently rated with approved 0–2 anchors. 7/8 numeric criterion decisions, 2/2 flags and 1/2 target decisions matched; no separate provisional control in chat. Duplicate underlying issue counted as distinct affected R03 and target. Earlier conceptual acknowledgment retained; focused calibration reopened rather than declaring success. Added explicit manual distinctness check and target reminder, recommend bounded aided paired contrast with concrete feedback. No score-scale, target, objective, time, gate or release change. Prior status 52b855904514a1ed50c4294918034e297661db4e, assessment 3508a1bf0c07d26500d8fc28c2af0225b9d9d5ee and refinement 92997c1c96bdd51e9fa38717348e7abd6f66e8b9 preserved in history. [Refinement](docs/assessment-calibration-refinement.md), [ASSESS-01](docs/handoffs/ASSESS-01-pilot-readiness.md). P03 open; target-device and cross-owner review outstanding. No individual ratings, keys or real learner data committed.


## 2026-12-14 — Workstream 06: aided confirmation and reviewer UX learning
Two fresh R03 synthetic decisions aligned 2/2 with prewritten anchors when original relevant response was adjacent to rubric and distinctness reminder. Mentor reported easier mobile evaluation, accepted valid alternatives. Bounded human scoring calibration complete with aid; no independent new overall-target judgment, no causal or reliability claim. Owner proposed adjacent evidence and removing redundant target question. Private guide r1 implements manual guidance, four task files byte-identical v0.4, ZIP integrity passed; site UX/derived status proposal for responsible workstreams, no implementation. Preserve human confirmation and existing target semantics, no new grading, scope, hours or gates. Prior status 7e718c6f16da554b4e7ee83cc6a9a331a64f392e and refinement 57329cfd51beca55dedb4906237f1f2dcbbbe4d2 preserved. P03 open pending target-device and coordination/QA; no live learner data or private keys committed. [Calibration](docs/assessment-calibration-refinement.md), [ASSESS-01](docs/handoffs/ASSESS-01-pilot-readiness.md).


## 2026-12-14 — Workstream 06: reproducible derived conclusion tests and assessment-side final reconciliation
Confirmed public HTML 0.3 unchanged (9df8bf1183b278f07bbf82bf0acab2023cbbf569); previous same-day input readback matched all nine public pins after L03 correction; old assessment v0.3 pin remains historical, current v0.4/r1 mapping unchanged for O01–04 and 300 planned minutes. Re-opened private v0.4-r1 ZIP, six matching entries CRC pass, four task files byte-identical to v0.4, guide hash confirmed. Executed 34 named synthetic decision-routing checks and 810 numeric/count eligibility combinations, all passed; saved same function and fixtures as [reference script](docs/assessment-target-rules.mjs) (0b62a41dccd849637b3d35611bb7e79e71740679). Distinguish completed shortfall from interrupted/unavailable evidence; contradictory R03/observation counts require review. Candidate conclusion remains human-confirmed, not automated semantic grading. [ASSESS-02](docs/handoffs/ASSESS-02-integrated-review.md) routes exact independent QA/device/measurement/05 integration tasks. Prior status bee5d525ece39a98a4d69913b61d9808667000df, assessment 5d101cbf1e43431740a5f254da294d19e9999a1f, ASSESS-01 f93c89b8a3119e5c8d67812fc782f2709fc0aae2 preserved. No new public learner file, live learner evidence, approval, budget, gate, site implementation or automatic cross-chat action. P02 assessment-side alignment complete; P03/04 target-device and independent reviews open; P05/P06 unchanged.


Previous status row (retained):
| 12 | Firebase and Neon isolated trials; local engine tests passed. Neon hosted denial role simulation passed; real JWT/browser positive saves not verified. Firebase Spark setup reported and inspected; deny-all, no Auth provider at last documented setup. | [CLOUD-05](docs/cloud/CLOUD-05-hosted-preflight.md), [CLOUD-06](docs/cloud/CLOUD-06-neon-hosted.md), [CLOUD-09](docs/cloud/CLOUD-09-firebase-setup.md); Firebase harness [run 49244089400](https://github.com/Liyanok/design-academy/actions/runs/49244089400) checked completed/success on 14 Dec, CI only, no hosted test pass. No provider selection, paid upgrade or production cloud integration. |

## Workstream 12 — CLOUD-12 authorized browser test preparation (2026-12-15)
Prior snapshot: 042bd64e16e34ef66983535aaafcc9c7f4079d2f. Verified Codex report at 31c95fe4d78ea7e315e6e8335f389605cddc3a6b (Firebase 12/12, Neon 2/2 limited UI preflight), CI 49244089400 success. Neon rechecked 2 auth accounts, zero memberships/progress/ops. Prepared parallel authorized SDK/browser tests at ac5c0e181a182395b6f7ad626010b6a950cef6f6; CI 49569780473 in_progress/pending. No actual hosted positive writes, grants, changes to provider configuration, spend or live site. [CLOUD-12](docs/cloud/CLOUD-12-authorized-checkpoint.md) sets scope, credential recovery/fresh pair recommendation, and execution gate. Needs owner/Codex local browser and explicit verified synthetic membership. Existing account credentials not recoverable from current evidence, no deletion/reset. No provider selection or C01–C14 closure.


Previous status row (retained):
| 12 | Both free London sandboxes: Codex Firebase 12/12 hosted initial auth/denial; Neon 2/2 UI preflight, 5 hosted SQL denial assertions; verified 2 unassigned Neon accounts. Authorized browser/API test runners prepared, hosted positive saves not run. | [CLOUD-12](docs/cloud/CLOUD-12-authorized-checkpoint.md), [Codex report](https://github.com/Liyanok/design-academy/blob/31c95fe4d78ea7e315e6e8335f389605cddc3a6b/docs/cloud/CLOUD-11-browser-preflight-results.md). Next: local synthetic credential recovery or fresh pair, exact scoped membership/rules, authorized tests. No provider selection, paid upgrade or production integration. |

## Workstream 12 — CLOUD-13 hosted evidence and concurrency diagnosis (2026-12-15)
Codex report [CLOUD-12 hosted results](https://github.com/Liyanok/design-academy/blob/63acc165047f16e34bb0b2f6750f8cd79b3ec79d/docs/cloud/CLOUD-12-hosted-results.md) verified in repository. CI 49569780473 success. Both providers confirmed positive authorized save and independent-session reread, isolation checks within differing scope, replay/stale rejection. Firebase independent writes passed, same-activity race unverified; Neon independent writes failed (only L1 rev2 persisted), same-activity skipped. Both logout checks passed separately. Firebase A L1 rev3/L2 rev1, Neon A L1 rev2 only; B empty per report. Direct Neon read corroborates one progress row, two ops, 4 auth accounts, 2 memberships, default read committed. Log query unavailable, no root cause verified. No trustworthy measured quota delta. Prepared [CLOUD-13 diagnostics](https://github.com/Liyanok/design-academy/blob/97a89a2d22f92988b3e7f9945852da68f2fe12de/experiments/cloud-poc/CONCURRENCY-DIAGNOSTIC.md) at 97a89a2d22f92988b3e7f9945852da68f2fe12de; exact partial-state guard, unique operation IDs, per-request sanitized outcomes, no new accounts or reset, Firebase 2 and Neon 2–4 logical writes only. CI 49579934074 in_progress/pending; hosted diagnostic not run. No cloud writes or permission changes by this chat. Owner reports 5% Codex quota remaining: defer local diagnostic until replenishment, no new Codex request now. No provider selection, live change, paid upgrade or C04 closure. Offline durability, mentor, expiry/revoke, resume, migration/restore and comparative resource measurements remain open.


Previous status row (retained):
| 12 | Both free London sandboxes verified positive hosted save and separate-session reread. Firebase independent writes passed; same-activity conflict unverified. Neon independent writes failed, same-activity skipped. Targeted diagnostics prepared; hosted retest deferred due to Codex quota. | [CLOUD-12 results](https://github.com/Liyanok/design-academy/blob/63acc165047f16e34bb0b2f6750f8cd79b3ec79d/docs/cloud/CLOUD-12-hosted-results.md), [CLOUD-13 diagnostics](https://github.com/Liyanok/design-academy/blob/experiment/cloud-poc-local/experiments/cloud-poc/CONCURRENCY-DIAGNOSTIC.md). No provider selection or production integration. |

## Workstream 12 — CLOUD-14 targeted diagnostic correction (2026-12-15)
Verified [CLOUD-13 hosted report](https://github.com/Liyanok/design-academy/blob/0acee8e976031b51413ac1caa755eda64e1b968f/docs/cloud/CLOUD-13-diagnostic-results.md), CI 49579934074 success. Firebase one save succeeded, second permission-denied; L1 rev4 completed and L2 unchanged. Data preservation observed, original rejection cause and explicit conflict behavior unverified. Neon stopped before baseline snapshot or any saves; direct read confirms L1 rev2 in_progress only, four auth accounts, two active learners, two operations. No new concurrency conclusion. Prepared [CLOUD-14](https://github.com/Liyanok/design-academy/blob/39a3c1f0acae5833bd6ded7634346fa2bfd6839a/experiments/cloud-poc/CLOUD-14.md) at 39a3c1f0acae5833bd6ded7634346fa2bfd6839a: classify stale Firebase update only after same-identity server reads confirm missing operation and newer revision, preserve original error code and evidence, no retry/overwrite; 8/8 isolated logic tests passed, hosted verification pending. Instrument fixed preflight steps and safe error categories, distinguish Neon login/session failure, update exact baseline and assert winner state, optional read-only mode. CI 49623056824 in_progress/pending. No cloud writes, accounts, grants, rules, billing or live site change. Next small Codex execution after successful CI using existing credentials, max two Firebase and two to four Neon logical saves; stop on preflight failure, report exact sanitized step, no automatic reruns. C04 and selection remain open.


Previous status row (retained):
| 12 | Both providers verified authorized save and separate-session reread. CLOUD-13 Firebase preserved data but conflict error remained generic; Neon stopped before writes. CLOUD-14 targeted correction/instrumentation prepared, 8/8 isolated logic checks passed; hosted retest pending. | [CLOUD-13 results](https://github.com/Liyanok/design-academy/blob/0acee8e976031b51413ac1caa755eda64e1b968f/docs/cloud/CLOUD-13-diagnostic-results.md), [CLOUD-14](https://github.com/Liyanok/design-academy/blob/experiment/cloud-poc-local/experiments/cloud-poc/CLOUD-14.md). No provider selection or production integration. |

## Workstream 12 — CLOUD-15 Neon identity diagnosis (2026-12-15)
Verified [CLOUD-14 hosted results](https://github.com/Liyanok/design-academy/blob/6ee5be2da8dcf8439c5020eee989908f488904ab/docs/cloud/CLOUD-14-diagnostic-results.md), exact CI 49623056824 success. Firebase same-activity test passed: L1 rev5 completed, L2 rev1 unchanged, losing request classified conflict by server-revision evidence while retaining permission-denied. No claim original denial cause resolved. Neon login A/A2/B and identity matching passed, read-A denied before any writes. Direct SQL confirmed 2 active learner members matching auth IDs, L1 rev2 in_progress unchanged. Reviewed current read/save definitions and authenticated execution. Added sandbox-only restricted academy_api.identity_probe(expected_actor text), three booleans only, authenticated execute, anonymous/public revoked, fixed search_path; SQL authenticated-role no-JWT simulation all false. No existing auth grants, policies, progress or accounts changed. New [CLOUD-15](https://github.com/Liyanok/design-academy/blob/36dffe71a62d28e29159bd0bc264bdf8109b52e4/experiments/cloud-poc/CLOUD-15.md) records probe and runner at 36dffe71a62d28e29159bd0bc264bdf8109b52e4, preserves 42501 and checks all three contexts. CI 49624615415 in_progress/pending; actual JWT probe not yet run. Next Codex bounded Neon-only read-first investigation, permits justified focused client fixes and up to two read-only retests, writes only if baseline matches (max 4 logical saves). Owner prefers balanced token use, not under-testing. Firebase no rerun for this issue. No billing, production changes, provider selection or Neon C04 closure.


Previous status row (retained):
| 12 | Firebase hosted independent and conflicting writes verified with application conflict evidence. Neon read-A denied after successful logins; membership verified, sandbox identity probe added and SQL-tested without JWT. CLOUD-15 hosted identity diagnosis pending. | [CLOUD-14 results](https://github.com/Liyanok/design-academy/blob/6ee5be2da8dcf8439c5020eee989908f488904ab/docs/cloud/CLOUD-14-diagnostic-results.md), [CLOUD-15](https://github.com/Liyanok/design-academy/blob/experiment/cloud-poc-local/experiments/cloud-poc/CLOUD-15.md). No provider selection or production integration. |

## Workstream 12 — CLOUD-16 API cache refresh and bounded retest (2026-12-15)
Verified CLOUD-15 report at 3a8d3671: first read-only pass, second PGRST202 at identity-probe-B before writes; CI 49624615415 passed. Hosted Neon catalog and grants confirmed; used Data API update to refresh schema cache. Initial partial update unexpectedly omitted max rows/CORS; immediately restored complete previous configuration and verified exact readback. No progress, membership, grants, billing or live site changed. Cache inconsistency remains hypothesis. [CLOUD-16](docs/cloud/CLOUD-16-neon-cache-retest.md) specifies two read-only passes then one bounded write test only if prerequisites pass, safe request metadata, and stop rule if recurrence persists. No repeated indefinite investigation; if blocked focus remaining Firebase tests while keeping Neon as trial candidate. No C04 Neon closure/provider selection.


Previous status row (retained):
| 12 | Firebase hosted independent and conflicting writes verified. Neon first read-only identity diagnostic passed; second PGRST202 before writes. Data API schema-cache refresh requested; original settings restored and verified after partial-update omission. Bounded hosted retest pending. | [CLOUD-15 results](https://github.com/Liyanok/design-academy/blob/3a8d3671c663a2be53c944c106633f4245da050f/docs/cloud/CLOUD-15-neon-results.md), [CLOUD-16](docs/cloud/CLOUD-16-neon-cache-retest.md). No provider selection or production integration. |

## Workstream 12 — CLOUD-17 provider investigation checkpoint and recovery candidate (2026-12-15)
Reviewed [CLOUD-16 hosted retest](https://github.com/Liyanok/design-academy/blob/434cfb69c979bb7aa9f64652941b02b1d0321451/docs/cloud/CLOUD-16-neon-results.md): first read-only run had identity false despite bearer header; second passed. No writes, cause unresolved; direct SQL verification unavailable to Codex. Per CLOUD-16 stop boundary, pause Neon C04 investigation and preserve sandbox, no final provider choice. Firebase leading candidate on observed evidence, continue remaining recovery/security tests. Prepared [CLOUD-17](https://github.com/Liyanok/design-academy/blob/974127bdf91966e07a81b594c7a0a4a7473c22a2/experiments/cloud-poc/CLOUD-17.md) at 974127bdf91966e07a81b594c7a0a4a7473c22a2: candidate pending journal and 14 local unit scenarios, memory-only default, explicit trusted-device opt-in only for synthetic POC, account-scoped validation, no auto overwrite, stable operation ID, server reread before clearing. CI 49640748468 queued at check; no unit or hosted success yet claimed. Local browser storage privacy, multi-tab journal, actual restart/network, UI, resume, migration/export/restore and mentor/revoke remain open. No cloud settings, accounts, grants, charges or site changes. No production provider/retention policy approved.


Previous status row (retained):
| 12 | Firebase hosted independent and conflicting writes verified. Neon C04 blocked after intermittent identity failure despite cache refresh; paused per CLOUD-16. Firebase recovery controller and 14 local unit scenarios prepared, CI pending. | [CLOUD-16 results](https://github.com/Liyanok/design-academy/blob/434cfb69c979bb7aa9f64652941b02b1d0321451/docs/cloud/CLOUD-16-neon-results.md), [CLOUD-17](https://github.com/Liyanok/design-academy/blob/experiment/cloud-poc-local/experiments/cloud-poc/CLOUD-17.md). No provider selection or production integration. |

## Workstream 12 — CLOUD-18–20 local recovery, portability and revocation verification (2026-12-15)
Owner requested autonomous work until local operator required. Verified CLOUD-17 CI 49640748468 success, 14/14 recovery controller cases. Prepared Hebrew local synthetic recovery UI with actual Chromium persistent profile restart, real browser offline flag, intercepted mock API and lost ACK simulation; Web Locks per actor/profile, trusted-device opt-in, no untrusted durable journal, explicit conflict discard confirmation and re-read. CI 49642912967 success on e5821b2; logs job 152894411519 confirm R01–R14, BR01–BR08, P01–P12, prior 8 conflict evidence assertions. Portability uses actual site v1/v2 parser (identical to dev 695f4b6); synthetic-only preview, ownership, no overwrite, source preserved, no automatic real-data import. Official docs checked 15 Dec: Firebase Standard free 1 GiB/50k reads/20k writes/20k deletes daily and 10 GiB outbound monthly; managed backups, PITR, restore, clone/export-import require billing. App-level progress export is not full backup. See [CLOUD-19](https://github.com/Liyanok/design-academy/blob/97c0f8b2f8830cb66f2474c3fc0c2b9c2517e877/experiments/cloud-poc/CLOUD-19.md). Extended local Firestore emulator tests F01–F10 passed in job 152896732804, run 49643566102 at 7be3e86: scoped mentor assignments, existing-client revocation, synthetic export and restore into fresh emulator state, idempotent replay and stale preview rejection. No actual hosted restore/deletion. Prepared [CLOUD-20](https://github.com/Liyanok/design-academy/blob/97c0f8b2f8830cb66f2474c3fc0c2b9c2517e877/experiments/cloud-poc/CLOUD-20.md) recovery/mentor hosted runners at 97c0f8b2f8830cb66f2474c3fc0c2b9c2517e877; latest CI 49643735130 in_progress/pending. Owner/Codex required for actual Firebase browser and authorized admin setup; one existing-pair logical recovery save and, only after success and explicit synthetic mentor approval, one new mentor account and limited membership followed by deactivation in same session. No cloud writes, grants, account creation, billing or live site changes by this chat. Remaining hosted C03/C07, expiry, actual lost ACK, lifecycle/retention, quota/latency and provider/production decisions; Neon paused, no provider selected. No routine manual export requirement. Local controller/UI are POC, not integrated site or full QA.


Previous status row (retained):
| 12 | Firebase hosted save/concurrency verified; Neon C04 blocked and paused. Local recovery 14/14, actual Chromium mock recovery 8/8, portability/preview 12/12, Firestore emulator 10/10 passed. Hosted recovery/mentor checkpoint prepared; operator required, latest CI pending at check. | [CLOUD-20](https://github.com/Liyanok/design-academy/blob/experiment/cloud-poc-local/experiments/cloud-poc/CLOUD-20.md), [local CI](https://github.com/Liyanok/design-academy/actions/runs/49642912967). Managed backup requires billing; app-level progress export not full backup. No provider selection or production integration. |

## Workstream 12 — CLOUD-21 hosted recovery/mentor evidence and final scoped checkpoint (2026-12-15)
Verified [CLOUD-20 report](https://github.com/Liyanok/design-academy/blob/9b1d235455514d98cb80fd69d67a93001e4b4e28/docs/cloud/CLOUD-20-firebase-results.md) and exact CI 49643735130 success. Hosted recovery 5/5 and mentor 3/3: offline queue/restart/replay verified; A L1 rev5 completed/L2 rev2 in_progress, B empty, synthetic mentor deactivated and same-session denied. No metered usage counts. Firebase provisional first choice, Neon paused, no provider or production approval inferred. [Evidence review](docs/cloud/CLOUD-21-evidence-review.md) records comparative limits, current official pricing, illustrative usage assumptions and production gaps. Prepared final hosted runner at 52360e894ed8f028dde130b09b725ecf93fd23fb, CI 49648019109 in_progress/pending: token refresh/invalid signature REST checks (not natural expiry), five read samples, A owner-bound export, one independent synthetic B fixture restore and idempotent retry; no deletion, new user, grant, spend or live change. Operator needed only for hosted execution; latest CI pending at check. Actual backup/recovery policy, physical-device and independent QA, privacy/retention and provider approval remain open.


Previous status row (retained):
| 12 | Firebase hosted recovery 5/5 and mentor scope/revoke 3/3 passed; prior local tests passed, hosted save/concurrency verified. Neon paused (C04 blocked). Final scoped Firebase checkpoint prepared: token refresh, latency samples, progress export and synthetic restore. | [CLOUD-21 review](docs/cloud/CLOUD-21-evidence-review.md), [CLOUD-20 results](https://github.com/Liyanok/design-academy/blob/9b1d235455514d98cb80fd69d67a93001e4b4e28/docs/cloud/CLOUD-20-firebase-results.md). Firebase provisional recommendation only; no provider approval or production integration. |

## Workstream 12 — CLOUD-22 provider recommendation, pending owner decision (2026-12-15)
Verified [CLOUD-21 hosted report](https://github.com/Liyanok/design-academy/blob/0a2f9298e1ef1cdc6b38a53d578464678a05933a/docs/cloud/CLOUD-21-firebase-results.md) and exact CI 49648019109 success. Six stages passed: forced auth refresh, invalid signature denied 403, five warm reads median 250 ms, private export ownership checks, independent synthetic B-owned fixture restore one logical save 1504 ms, idempotent replay with A unchanged. No isolated metered delta; cumulative counters not attributed to run. No actual token expiry, full disaster recovery or production release. [CLOUD-22](docs/cloud/CLOUD-22-provider-recommendation.md) records scoped evidence disposition C01–C14, recommends Firebase Spark for next isolated synthetic integration only and requests owner approval. Neon paused, preserved alternative; no provider universally disqualified. No further Codex run for this decision. No new cloud changes, costs, accounts or live site changes by this chat; no waiver of production gates.


Previous status row (retained):
| 12 | Firebase final hosted checkpoint 6/6 passed (refresh, invalid signature, export/restore/replay, warm read median 250 ms). Prior hosted recovery and mentor passed; Neon paused C04 blocked. Candidate recommendation ready, owner decision required. | [CLOUD-22 provider recommendation](docs/cloud/CLOUD-22-provider-recommendation.md), [CLOUD-21 results](https://github.com/Liyanok/design-academy/blob/0a2f9298e1ef1cdc6b38a53d578464678a05933a/docs/cloud/CLOUD-21-firebase-results.md). Synthetic integration only if approved; no production approval. |
Previous DEP09 and 12 rows (retained):
| DEP09 | C: production account/progress | 12 → 07/09/10 + owner | Both trial providers still need hosted identity/isolation and durable progress evidence; local/CI success not hosted pass. Owner must approve provider/production scope after comparison; no real data or billing change. [CLOUD-05](cloud/CLOUD-05-hosted-preflight.md), [CLOUD-06](cloud/CLOUD-06-neon-hosted.md), [CLOUD-09](cloud/CLOUD-09-firebase-setup.md). |
| 12 | Isolated authorized synthetic trials and comparisons | Production data, provider selection, unapproved settings or spend |

## Workstream 12 — CLOUD-23 owner decision and isolated integration (2026-12-15)
Owner explicitly approved Firebase free plan and autonomous architecture/isolated synthetic integration in chat. Scope: Firebase Authentication + Firestore Standard Spark as implementation candidate, no production region/real accounts/data, paid services, change to live site or release. CLOUD-22 proposed selection is now approved for that scope; other production gates unchanged. Neon paused, sandbox retained. [CLOUD-23 architecture](docs/cloud/CLOUD-23-integration-architecture.md) defines branch experiment/firebase-site-integration pinned at 695f4b6c1223e46112ab82e3ccff577ff1b0e6b5, provider-neutral port, existing two-fixture mapping, default memory-only, separate lab entry, no demo migration, remaining decisions/handoff. Branch created; implementation/test results tracked separately.


Previous status row (retained):
| 12 | Owner approved Firebase Spark for isolated synthetic integration. POC evidence verified; architecture candidate documented, isolated branch created. | [CLOUD-23 architecture](docs/cloud/CLOUD-23-integration-architecture.md), [CLOUD-22 evidence](docs/cloud/CLOUD-22-provider-recommendation.md). No production region/real data/paid services/release approved. |

## Workstream 12 — CLOUD-24 isolated integration implementation (2026-12-15)
Following explicit CLOUD-23 approval, created actual React/TypeScript site lab on experiment/firebase-site-integration, exact fb761273ae8fb55c9b27b74ac8709dc01b964422, using existing catalog, LessonReading, UI components and tokens; typed session/port/mock and guarded modular Firebase adapter. Normal build excludes lab and release blocked. Initial CI 49650493071 build, isolation and lab build steps successful; full workflow completed/cancelled at check. Latest strengthened revision CI 49650873481 in_progress/pending. No unrun test success claimed. [CLOUD-24](docs/cloud/CLOUD-24-integration-handoff.md) records handoff and scoped hosted operator runner, one logical existing-pair mutation only; updated lock and CI required. No production region, real data, persistent-device policy, resume pointer or release approval. One pending op memory-only in lab; durable recovery separately verified in POC. Dev head 695f4b6c1223e46112ab82e3ccff577ff1b0e6b5, no cloud changes, charges or live site changes.

## Workstream 07 — D25 professional progress experience (2026-12-16)
Prior state: D21/D24 approved minimal gamification and hybrid IA; deployed home observed 15 Dec in public synthetic dev preview, desktop/light, no known progress history: static orientation, generic select-activity CTA, fictional module/unit and goal selector. Owner asked to deepen Duolingo-inspired journey while avoiding childish game, and explicitly approved recommendations 16 Dec. Prior research/proposal frozen at [8025dd35](https://github.com/Liyanok/design-academy/blob/8025dd35dcbb4abc3f35f6cc8227e41d71497a81/docs/product-progress-experience-proposal.md) (v0.1): Duolingo official docs + inspected Mobbin iOS references, Uxcel/Codecademy/Khan Academy, focused learning science and gamification literature. Result: D25 clarifies PEX01–08; personal workspace and one useful next action, visual journey with current focus, separate completion/feedback/competency, informative completion moments, evidence-linked recognition, flexible goals, existing retrieval/challenges, adult accessible visual identity. R1 high priority home/path/next action/feedback; recognition/completion summary/goals/retrieval secondary sequencing within existing commitments. Preserve D21/D24, 51 FR (38/11/2), 12 NFR, 32 EC, 9 BR + 10 GBR, GM07/FR38 and FR44 deferred, syllabus/assessment and pilot delivery independence, free-first, no competition/XP/punitive streaks/reward locks. [PEX v0.2](docs/product-progress-experience-proposal.md); [PROD-02 handoff](docs/handoffs/PROD-02-progress-experience.md). This is owner approval of product direction, not proof of effectiveness, final visual design, achievement criteria, new rubric or implementation/release authority. No production sync/hosting/real learner data authorization; Firebase Spark experiment remains isolated. Prior draft/history retained in Git. Scope-limited documentation QA and cross-workstream handoff; other status rows not independently reconciled.


## Workstreams 08/09 — Rubik site typography (2026-12-16)
Owner explicitly approved replacing Noto Sans Hebrew Variable with Rubik for the development preview after a technical and reading-evidence comparison with Heebo (Assistant excluded by owner preference). [Research and handoff](docs/design/typography-rubik-2026-12-16.md); [implementation](https://github.com/Liyanok/design-academy/commit/71dd2fc4bd9b796c81814bfaca868c1cf935ccbc). Use one local self-hosted variable family, Rubik 5.3.1, OFL-1.1; keep existing text sizes, weights, spacing, colors and layout. No claim of superior Hebrew reading performance. Normal/italic, Hebrew and Latin, license and local-only requests covered by targeted regression; npm lock generated and read back, local npm ci and license script passed; CI build and release-block check passed; full browser/preview deployment [run 49829147020](https://github.com/Liyanok/design-academy/actions/runs/49829147020) still in progress. No official course release, content, cloud, assessment, or brand-palette change. Human and independent typography QA remain open.

Prior state: live baseline 695f4b6 used Noto Sans Hebrew Variable (16px UI, 18px desktop lesson prose with line-height 1.8). Alternatives: keep Noto for low change cost; use Heebo for Hebrew/Latin UI; use Rubik for a more welcoming identity; pairing two families was considered but not preferred without evidence of a reading benefit. Technical: replacement of only one dependency and exact lock entry, local font CSS and normal/italic imports, single family token feeding body and Tailwind sans, update generated license path, smoke allowlist and targeted cross-script font regression. No change to existing scale or content. npm 5.3.1 tarball license and local install verified; an optional independent local WOFF2 binary inspection could not run because Python Brotli decoder was absent (browser checks still required). CI run pending at recording; preserve baseline if failing. No learner readability comparison, no final design or accessibility conformance signoff.

## Workstream 12 — CLOUD-25 D25 compatibility review and handoff (2026-12-16)
Previous status row retained:
| 12 | Firebase Spark approved for isolated synthetic integration. Actual site lab implemented, first build/isolation checks successful; strengthened browser/controller checks pending final CI. | [CLOUD-24 integration handoff](docs/cloud/CLOUD-24-integration-handoff.md), [CLOUD-23](docs/cloud/CLOUD-23-integration-architecture.md). Hosted site smoke and dependency lock review next; no production release. |

Owner requested read-only architecture compatibility review of D25 and PROD-02. Compared approved product revision be9892bc against exact isolated lab 9e0314b09e17e481611196b250197b48973eb1ad and pre-existing demo domain code. Verified GitHub Actions 49653666064 success (local-only clean install, normal build exclusion, lab build, tests); CLOUD-24 results branch 06714d1e reports 10/10 local and 5/5 hosted, one logical A practice save now r3; no repeats. Prior POC CLOUD-20/21 recovery and mentor evidence remains separate. Findings: reusable Firebase Spark scoped transaction/session mechanisms plus local demo selectors, but cloud contract only two fixtures/version 1; home/next partial, resume pointer, hierarchy/version history, separate feedback/competency/recognition domains and goal cloud save not implemented; recovery policy/open QA. Proposed minimum versioned activity records and derived rollups from catalog, scoped data domains/authority, optional resume and manual goal first. No provider change indicated, no automatic award/competency, no cost expansion; rules/permissions/retention/DR and real-data/release decisions remain open. [CLOUD-25 report](docs/cloud/CLOUD-25-D25-compatibility.md); [handoff to 07/08/09](docs/handoffs/CLOUD-25-PEX-compatibility-handoff.md). Lab has no public URL; reference public preview is distinct (latest Rubik dev 71dd2fc4 CI/deploy 49829147020 confirmed successful, no live visual review); mock local build route documented. No site/code/cloud/DB/rules/accounts/charges/live changes, no new decision or scope gate; no new learner or browser QA claimed. Documentation only.


### Verified follow-up — Rubik deployment (2026-12-16)
Exact CI [49829147020](https://github.com/Liyanok/design-academy/actions/runs/49829147020) at 71dd2fc4bd9b796c81814bfaca868c1cf935ccbc: job 153532111372 success; 113 Chromium + 35 Firefox focused + 1 Firefox diagnostic + 35 WebKit focused = 184 passed. Build, release-block, preview smoke and cold-cache mobile size budget passed. Home/lesson encoded bytes 349221/313728 vs prior 338102/302610 (~11 KB additional on each); compressed home/lesson JS 138703/188706 bytes, raw dist 1228582 bytes. Measured median LCP 2432/2292 ms in synthetic lab, not field Core Web Vitals. Deployment job 153535490327 success. Direct external Chrome browser opened the public development site and verified computed Rubik Variable on body/home heading and fully loaded lesson title/body (18px/32.4px line height); visual spot checks of desktop light home and lesson showed no obvious unintended clipping or overflow in inspected viewports. CI runs font-loading checks, not proof of reader comfort or complete manual accessibility. Remaining: learner long-form readability, native zoom/AT, physical device and independent visual assessment of all states/modes. No content or course-release scope change.


## Workstream 00 — D26 AI resource efficiency (2026-12-16)
Owner supplied preliminary Codex diagnosis and authorized cross-project operating policy [AI-EFF-01](docs/ai-resource-efficiency.md). Target 25–40% is a hypothesis, not measured savings or a hard cap. Preserve quality gates, research depth, autonomy and pinned eval conditions. Targeted startup reads, deterministic batching, valid evidence reuse, checkpoints and lightweight routine measurement; no new architecture, telemetry, broad experiments or paid usage.

Reviewed AGENTS, architecture, retrieval, coordination, SKILL-01, evals, ownership and QA at 659045f4ae423d51c0bd532189daa9d217df32f1. Replaced blanket startup reads; retained source checks, draft status and frozen protocols. Owner-reported 94.21% weekly allowance across two threads, 228.3M/37M cumulative tokens, 1048/277 calls, 98.93%/97.45% cached input, 7.3% identical repeats. No raw-log audit or quota attribution. Alternatives rejected: blanket effort reduction, arbitrary call caps, new telemetry or broad reruns. Measure comparable routine tasks and quality; no savings established.
