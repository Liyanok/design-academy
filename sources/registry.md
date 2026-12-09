# Design Academy — Source Registry

> Current canonical inventory: [registry.yaml](registry.yaml), v0.18 at 2026-12-09 reconciliation. The sections below preserve historical snapshots, not current per-source status. Consult YAML for current metadata and [alias reconciliation](alias-reconciliation.md) for local IDs.

**DA-005 | v0.2 | 2026-12-08 | Approved inventory (not claim verification)**

גרסה ראשונה: 55 פריטי מקור בסקירה ראשונית, 25 נקודות כניסה מהמפה, 9 מועמדים לתהליכי עבודה. יש חפיפה בין הקבוצות; אין לסכום אותם כמקורות ייחודיים.

## כללי שימוש

- Screened = נבדקה התאמה ראשונית מתוך דף ציבורי או תוצאת חיפוש. אין עדיין אימות ברמת טענה, בדיקת מלוא הטקסט או אישור לשימוש חוזר.
- P0: נדרש בשלב התשתית; P1: לפני פיתוח הנושא; P2: משלים.
- ידע מקצועי, מסגרות מיומנות, תיעוד רכיבים והשראה אינם תחליפים זה לזה.
- ברירת מחדל: הפניה וסיכום מקורי, ללא העתקת טקסטים, איורים או קוד לפני בדיקת רישיון.
- Figma ו-Mobbin: מנויים קיימים לפיתוח ההכשרה; לא דרישה לרכישה ללומד.

## מקורות לפי עדיפות

### P0

#### R001 — [HCI CS Core](https://csed.acm.org/hci-cs-core/)
ACM/IEEE-CS/AAAI CS2023 · academic_framework · HF-01, HF-02, UR-01, UR-09, X-01, X-03, LS-02
- תחולה: מיפוי יסודות HCI ואחריות מקצועית
- מגבלה: מסגרת למדעי המחשב, לא תוכנית UX למתחיל
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R002 — [Digital user experience (UX) professional](https://occupational-maps.skillsengland.education.gov.uk/maps/occupation/OCC0470)
Skills England · competency_framework · LS-02, HF-01, PD-12, X-02
- תחולה: מיפוי מיומנויות ותפקידים
- מגבלה: מסגרת בריטית מקצועית, לא רף חובה למתחיל בישראל
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R003 — [The Definition of User Experience (UX)](https://www.nngroup.com/articles/definition-user-experience/)
Nielsen Norman Group · professional_guidance · HF-01
- תחולה: הגדרת UX והיקפו
- מגבלה: הגדרה מקצועית, לא מחקר השוואתי
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R004 — [10 Usability Heuristics for User Interface Design](https://www.nngroup.com/articles/ten-usability-heuristics/)
Jakob Nielsen / NN/g · professional_guidance · HF-07, HF-04, HF-09, PD-09
- תחולה: כללי ביקורת שימושיות
- מגבלה: היוריסטיקות אינן תקן או בדיקת משתמשים; לבדוק הרשאות לשימוש באיורים
- גישה: public_web; no_new_purchase_identified | רישיון: attribution_requested_on_page; other_rights_unchecked | מצב: screened

#### R006 — [When to Use Which User-Experience Research Methods](https://www.nngroup.com/articles/which-ux-research-methods/)
NN/g · professional_guidance · UR-01, UR-04, UR-05, UR-08, UR-11
- תחולה: בחירת שיטה לפי שאלה וסוג נתונים
- מגבלה: לא פרוטוקול מלא או הנחיה לקביעת גודל מדגם
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R007 — [Plan a round of user research](https://www.gov.uk/service-manual/user-research/plan-round-of-user-research)
GOV.UK Service Manual · practice_guide · UR-01, UR-03
- תחולה: תכנון מחקר, הנחות, גיוס והסכמה
- מגבלה: המלצות שירות ציבורי בריטי; להתאים למשימה
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R012 — [Framework for Innovation](https://www.designcouncil.org.uk/resources/framework-for-innovation)
Design Council · professional_framework · HF-02, PD-01, PD-02, PD-06
- תחולה: Double Diamond וחקירת חלופות
- מגבלה: לא תהליך לינארי או מרשם לכל משימה
- גישה: public_web; no_new_purchase_identified | רישיון: CC BY 4.0 stated for framework | מצב: screened

#### R022 — [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/2024/REC-WCAG22-20241212/)
W3C · standard · AX-01, AX-02, AX-03, AX-04, AX-05, AX-06, AX-07, AX-11
- תחולה: קריטריונים נורמטיביים לנגישות Web, מהדורת 2024-12-12
- מגבלה: יש לבדוק כל קריטריון ותחולתו; לא חוות דעת משפטית או הצהרת תאימות
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R031 — [Learning Principles](https://www.cmu.edu/teaching/principles/learning.html)
CMU Eberly Center · research_synthesis · LS-01, LS-04, LS-05, LS-08, LS-09
- תחולה: ידע קודם, ארגון ידע, תרגול, משוב ומוטיבציה
- מגבלה: סינתזה פדגוגית; לא הוכחה לכל יישום בהכשרת מעצבים
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R032 — [Learning Objectives](https://www.cmu.edu/teaching/designteach/syllabus/newcourse/learningobjectives.html)
CMU Eberly Center · practice_guide · LS-02, LS-03
- תחולה: ניסוח מטרות מדידות
- מגבלה: יעד מדיד אינו בהכרח יעד איכותי; נדרשת התאמה לתפקיד
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R033 — [Align Assessments, Objectives, Instructional Strategies](https://www.cmu.edu/teaching/assessment/basics/alignment.html)
CMU Eberly Center · practice_guide · LS-03, LS-07
- תחולה: התאמת הוראה והערכה למטרות
- מגבלה: אינו מחוון להערכת עיצוב בפני עצמו
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R034 — [Creating and Using Rubrics](https://www.cmu.edu/teaching/assessment/assesslearning/rubrics.html)
CMU Eberly Center · practice_guide · LS-07, LS-08
- תחולה: מחוונים וקריטריונים למשוב
- מגבלה: דורש תיקוף וכיול למטלות עיצוב
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R035 — [Teaching the science of learning](https://doi.org/10.1186/s41235-017-0087-y)
Weinstein, Madan & Sumeracki (2018) · peer_reviewed_review · LS-05, LS-06, LS-09
- תחולה: אסטרטגיות למידה מבוססות מחקר
- מגבלה: לא כל אסטרטגיה יעילה באותה מידה בכל הקשר; לבחון העברה לעיצוב
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R036 — [A Meta-Analysis of Ten Learning Techniques](https://doi.org/10.3389/feduc.2021.581216)
Donoghue & Hattie (2021) · peer_reviewed_meta_analysis · LS-06, LS-09
- תחולה: השוואת אסטרטגיות למידה ותרגול
- מגבלה: תוצאות משתנות לפי חומר ומשימת הערכה; אין להסיק לו״ז קבוע
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R037 — [Organizing Instruction and Study to Improve Student Learning](https://ies.ed.gov/ncee/WWC/PracticeGuide/1)
Institute of Education Sciences / WWC · evidence_based_guide · LS-04, LS-05, LS-06
- תחולה: המלצות לארגון הוראה ולמידה
- מגבלה: נסקר דף המדריך בלבד, לא PDF; לבדוק תחולה להכשרת מבוגרים
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R045 — [Understand users and their needs](https://www.gov.uk/service-manual/service-standard/point-1-understand-user-needs)
GOV.UK Service Manual · practice_guide · HF-02, PD-01, UR-01
- תחולה: הבנת צרכים והקשר שימוש
- מגבלה: תקן שירות בריטי, לא חובה מקומית
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R046 — [Design Your Course](https://www.cmu.edu/teaching/designteach/design/index.html)
CMU Eberly Center · practice_guide · LS-01, LS-02, LS-03
- תחולה: תכנון הקורס כמכלול
- מגבלה: מדריך כניסה; נדרש לפתח מפה ייעודית
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R049 — [UX Research Cheat Sheet](https://www.nngroup.com/articles/ux-research-cheat-sheet/)
NN/g · professional_guidance · UR-02, UR-01
- תחולה: מיפוי מחקר מתחרים ופעילויות מחקר
- מגבלה: אינדקס ולא פרוטוקול מחקר השוואתי
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R055 — [Evaluating Sources](https://uscupstate.libguides.com/c.php?g=667010&p=10073172)
University of South Carolina Upstate Library · practice_guide · X-05, UR-02, X-06
- תחולה: בדיקת מקור, קריאה רוחבית ומעקב למקור מקורי
- מגבלה: שיטת סינון אינה ערובה לאמת; נדרשת סקירה מקצועית נוספת
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

### P1

#### R005 — [Mental Models and User Experience Design](https://www.nngroup.com/articles/mental-models/)
NN/g · professional_guidance · HF-05
- תחולה: ציפיות ומודלים מנטליים
- מגבלה: דוגמאות אינן ממצאים על קהל היעד שלנו
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R008 — [Using in-depth interviews](https://www.gov.uk/service-manual/user-research/using-in-depth-interviews)
GOV.UK Service Manual · practice_guide · UR-04
- תחולה: הכנת ריאיון וביצועו
- מגבלה: לא תחליף להכשרה במחקר איכותני
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R009 — [Getting informed consent for user research](https://www.gov.uk/service-manual/user-research/getting-users-consent-for-research)
GOV.UK Service Manual · practice_guide · UR-03, X-01
- תחולה: הסכמה מדעת והסבר למשתתף
- מגבלה: לא קביעה משפטית לישראל
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R010 — [Using moderated usability testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing)
GOV.UK Service Manual · practice_guide · UR-09, PD-07
- תחולה: בדיקות משימות ואבות טיפוס
- מגבלה: אינו מצדיק מדגם קבוע או תוקף כמותי
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R011 — [Heuristic Evaluations: How to Conduct](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/)
NN/g · professional_guidance · UR-10, UI-12
- תחולה: הערכת מומחים ותיעוד בעיות
- מגבלה: דורש ידע והקשר; אינו מחקר משתמשים
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R013 — [User Journeys vs. User Flows](https://www.nngroup.com/articles/user-journeys-vs-user-flows/)
NN/g · professional_guidance · UR-07, PD-05, PD-13
- תחולה: הבחנה בין מסע משתמש לזרימה
- מגבלה: מפות צריכות להתבסס על ראיות ולא על דמיון
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R014 — [How to set performance metrics for your service](https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service)
GOV.UK Service Manual · practice_guide · PD-01, PD-11, CX-08
- תחולה: בחירת מדדי הצלחה והצלבה עם מחקר
- מגבלה: מדדי שירות ציבורי אינם מדדי מוצר אוניברסליים
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R015 — [5 Principles of Visual Design in UX](https://www.nngroup.com/articles/principles-visual-design/)
NN/g · professional_guidance · HF-03, UI-01, UI-03, UI-04
- תחולה: עקרונות עיצוב חזותי
- מגבלה: אינו מקור מספק לכל פסיכולוגיית התפיסה או תורת הצבע
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R016 — [8 Design Guidelines for Complex Applications](https://www.nngroup.com/articles/complex-application-design/)
NN/g · professional_guidance · CX-01, CX-10, CX-12, PD-08
- תחולה: דפוסים למערכות מורכבות ומשתמשים מומחים
- מגבלה: התאמה לסביבת העבודה דורשת מחקר
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R017 — [Application Complexity: A 5-Layer Framework](https://www.nngroup.com/articles/complex-application-design-framework/)
NN/g · professional_framework · CX-01, CX-12, HF-10
- תחולה: מורכבות משימה, סביבה וארגון
- מגבלה: מסגרת ניתוח, לא מדד אובייקטיבי מוחלט
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R018 — [Data table – Guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)
IBM Carbon Design System · design_system_documentation · CX-03, CX-06, UI-07
- תחולה: דפוסי טבלאות ופעולות
- מגבלה: תלוי מערכת וגרסה; אינו הוכחת שימושיות
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R019 — [Data visualization – Overview](https://www.carbondesignsystem.com/building-blocks/data-visualization/overview)
IBM Carbon Design System · design_system_documentation · CX-08
- תחולה: נקודת כניסה להצגת נתונים
- מגבלה: נדרשים מחקרים והנחיות תרשימים ספציפיים
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R020 — [Table](https://ant.design/components/table/)
Ant Design · design_system_documentation · CX-03, CX-04, CX-06, UI-07
- תחולה: יכולות טבלה, מיון, סינון ובחירה
- מגבלה: תיעוד מימוש, לא דרישה לעיצוב
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R021 — [Form](https://ant.design/components/form/)
Ant Design · design_system_documentation · CX-05, CW-03, UI-08
- תחולה: טפסים, ולידציה, תלות ושדות דינמיים
- מגבלה: תלוי גרסת רכיב; לא מחקר על משתמשים
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R023 — [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
W3C WAI · implementation_guide · AX-04, AX-05, AX-11, UI-08
- תחולה: התנהגות רכיבים וסמנטיקה נגישה
- מגבלה: מדריך לא נורמטיבי; דורש בדיקות בפועל
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R024 — [Evaluating Web Accessibility Overview](https://www.w3.org/WAI/test-evaluate/)
W3C WAI · practice_guide · AX-10
- תחולה: שיטות וכלים לבדיקת נגישות
- מגבלה: בדיקה אוטומטית אינה מוכיחה תאימות
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R025 — [Structural markup and right-to-left text in HTML](https://www.w3.org/International/questions/qa-html-dir)
W3C Internationalization · implementation_guide · AX-08, UI-06
- תחולה: כיוון מסמך ותכונות לוגיות
- מגבלה: לא מספק לבדו הכרעות mirroring של אייקונים
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R026 — [Inline markup and bidirectional text in HTML](https://www.w3.org/International/articles/inline-bidi-markup/)
W3C Internationalization · implementation_guide · AX-08, CW-07
- תחולה: טקסט דו-כיווני משולב
- מגבלה: נדרש לבדוק תרחישי עברית אמיתיים
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R027 — [המדריך לאפיון השפה הממשלתית](https://harhayeda.gov.il/guides-digital-transformation/language-characterization-guide/)
מערך הדיגיטל הלאומי · practice_guide · CW-01, CW-06, CW-07
- תחולה: כתיבה דיגיטלית בהירה בעברית
- מגבלה: נסקר דף הנחיתה בלבד; מדריך מלא דורש סקירה ורישיון
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R029 — [Use clear language](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/tone-of-voice/clear-language/)
GOV.UK · practice_guide · CW-01, CW-02, CW-06
- תחולה: כתיבה פשוטה ובהירה
- מגבלה: התאמה לעברית ולמוצרים שאינם שירות ציבורי
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R030 — [Error message](https://design-system.service.gov.uk/components/error-message/)
GOV.UK Design System · design_system_documentation · CW-03, CW-04, PD-09
- תחולה: הודעות שגיאה על קלט משתמש
- מגבלה: לא מיועד לכל שגיאת מערכת; דפוס תלוי הקשר
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R038 — [Universal Design for Learning Guidelines](https://udlguidelines.cast.org/)
CAST · professional_framework · LS-10, AX-01
- תחולה: הפחתת חסמים ודרכי ייצוג ומעורבות
- מגבלה: לא הוכחה שכל בחירה משפרת למידה; לא תיאוריית סגנונות למידה
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R039 — [Guide to auto layout in Figma](https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma)
Figma Learn · tool_documentation · UI-04, UI-06, UI-11
- תחולה: עבודה עם Auto Layout
- מגבלה: יכולות תלויות גרסה; לא תחליף לידע בעיצוב
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R040 — [Card Sorting: Uncover Users’ Mental Models](https://www.nngroup.com/articles/card-sorting-definition/)
NN/g · professional_guidance · UR-08, PD-04
- תחולה: ארגון מידע באמצעות מיון כרטיסים
- מגבלה: לא מחליף בדיקת ניווט או מחקר על משימות
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R041 — [Managing user research data and participant privacy](https://www.gov.uk/service-manual/user-research/managing-user-research-data-participant-privacy)
GOV.UK Service Manual · practice_guide · UR-03, X-01
- תחולה: פרטיות וטיפול בנתוני מחקר
- מגבלה: הקשר משפטי בריטי, לא ייעוץ מקומי
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R042 — [Qualitative User-Research Methods: An Overview](https://www.nngroup.com/articles/qual-research-methods/)
NN/g · professional_guidance · UR-04, UR-06
- תחולה: שיטות איכותניות ועיבוד שיטתי
- מגבלה: היקף סקירה, לא הדרכה מלאה לניתוח תמות
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R043 — [Quantitative User-Research Methodologies: An Overview](https://www.nngroup.com/articles/quantitative-user-research-methods/)
NN/g · professional_guidance · UR-05, UR-11
- תחולה: בחירת שיטה כמותית
- מגבלה: נדרשת הרחבה בסטטיסטיקה ותוקף
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R044 — [Patterns](https://design-system.service.gov.uk/patterns/)
GOV.UK Design System · design_system_documentation · PD-08, CW-03, CX-05
- תחולה: דפוסי משימות וטפסים
- מגבלה: נסקר אינדקס; כל דפוס ייבדק בנפרד
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R047 — [Using performance data to improve your service](https://www.gov.uk/service-manual/measuring-success/using-data-to-improve-your-service-an-introduction)
GOV.UK Service Manual · practice_guide · PD-11
- תחולה: שיפור באמצעות נתוני ביצוע ומחקר
- מגבלה: העברה ללמידה היא אנלוגיה בלבד; LS-11 דורש מקור פדגוגי נוסף
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R048 — [Signifiers, not affordances](https://jnd.org/signifiers-not-affordances/)
Don Norman · primary_author_essay · HF-06
- תחולה: הבחנה בין affordance ל-signifier
- מגבלה: מאמר מושגי, לא ניסוי מבוקר
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R050 — [Writing user stories](https://www.gov.uk/service-manual/agile-delivery/writing-user-stories)
GOV.UK Service Manual · practice_guide · PD-03, PD-12, X-02
- תחולה: הגדרת צורכי משתמש בסיפורי משתמש
- מגבלה: תוצר agile אינו תחליף למחקר
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R051 — [Deciding on priorities](https://www.gov.uk/service-manual/agile-delivery/deciding-on-priorities)
GOV.UK Service Manual · practice_guide · PD-10
- תחולה: תעדוף עבודה ושיפור מתמשך
- מגבלה: שיטות תעדוף תלויות בהקשר ובנתונים
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R052 — [Design Systems 101](https://www.nngroup.com/articles/design-systems-101/)
NN/g · professional_guidance · UI-09, UI-10, UI-13
- תחולה: מבנה מערכת עיצוב וניהולה
- מגבלה: לא מפרט מערכת או ראיה ליעילות של רכיב מסוים
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

#### R053 — [Icons](https://ant.design/docs/spec/icon/)
Ant Design · design_system_documentation · UI-05
- תחולה: עקרונות אייקונים במערכת Ant
- מגבלה: שפה ויזואלית מסוימת, לא כלל אוניברסלי
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

### P2

#### R028 — [איך לכתוב שירות דיגיטלי ציבורי](https://campus.gov.il/course/digitalil-gov-digitalil-microcopyforgovil-he/)
Campus IL / מערך הדיגיטל · course_reference · CW-01, CW-03, CW-04, CW-07
- תחולה: חומר למידה משלים בעברית
- מגבלה: נסקרה תוכנית הקורס, לא תוכנו המלא; תנאי הרשמה והפצה לבדיקה
- גישה: public_course_listing; enrollment_terms_unchecked | רישיון: not_checked | מצב: screened

#### R054 — [Guidance for generative AI in education and research](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research?hub=800)
UNESCO · policy_guidance · LS-12, X-03
- תחולה: הנחיות לשימוש אחראי ב-AI בהוראה
- מגבלה: נסקר דף פרסום בלבד; נדרשת קריאה מלאה לפני יישום
- גישה: public_web; no_new_purchase_identified | רישיון: not_checked | מצב: screened

## מועמדים לתהליכי עבודה (לא ראיה עצמאית)

| מזהה | מקור | שימוש |
|---|---|---|
| E01 | [Owl-Listener Designer Skills](https://github.com/Owl-Listener/designer-skills/blob/main/INDEX.md) | מיפוי ותהליכי עבודה |
| E02 | [Wondelai Skills](https://github.com/wondelai/skills) | פרשנות ספרותית לבחינה |
| E03 | [Senior PD Workshop Guide](https://danielboaron23.github.io/senior-pd-workshop-kit/guide.html) | Triage, רכיבים, Evals |
| E04 | [else Four Pillars](https://github.com/hanigirl/else-4-pillars-inspiration) | מחקר השראות |
| E05 | [Torq Research Agents](https://hanigirl.github.io/torq-deck/torq2/) | הפרדת שלבי מחקר |
| E06 | [Claude Skills Workshop](https://danielboaron23.github.io/senior-pd-workshop-kit/course/workshop-skills.html) | מבנה Skill |
| E07 | [Claude Skills for Designers](https://claude-skills-designers.vercel.app/) | גילוי Skills |
| E08 | [Designers Build Summary](https://danielboaron23.github.io/designers-build-summary/) | הכשרה עתידית ב-AI |
| E09 | [Design AI UI Resources](https://designai-ui-resources.vercel.app/) | ספריית משאבים |

## כיסוי אשכולות

מיפוי ראשוני: 80/91 אשכולות עם לפחות התאמה אחת; 5/6 חתכים. התאמה אינה כיסוי מלא של תתי-נושאים.

| מזהה | אשכול | מקורות בסקירה ראשונית |
|---|---|---|
| HF-01 | יסודות המקצוע | R001, R002, R003 |
| HF-02 | עיצוב ממוקד אדם | R001, R012, R045 |
| HF-03 | תפיסה חזותית | R015 |
| HF-04 | זיכרון ולמידת ממשק | R004 |
| HF-05 | מודלים מנטליים | R005 |
| HF-06 | עקרונות אינטראקציה אנושית | R048 |
| HF-07 | שימושיות והיוריסטיקות | R004 |
| HF-08 | קבלת החלטות | פער לסקירה |
| HF-09 | שגיאות אנוש | R004 |
| HF-10 | גורמי אנוש מתקדמים | R017 |
| UR-01 | תכנון מחקר | R001, R006, R007, R045, R049 |
| UR-02 | מחקר משני | R049, R055 |
| UR-03 | גיוס ואתיקה | R007, R009, R041 |
| UR-04 | מחקר איכותני | R006, R008, R042 |
| UR-05 | מחקר כמותי | R006, R043 |
| UR-06 | סינתזה | R042 |
| UR-07 | מודלים מבוססי מחקר | R013 |
| UR-08 | בדיקות ארכיטקטורת מידע | R006, R040 |
| UR-09 | בדיקות שימושיות | R001, R010 |
| UR-10 | ביקורת מומחים | R011 |
| UR-11 | ניסויים ומדידה מתקדמת | R006, R043 |
| PD-01 | הגדרת בעיה וערך | R012, R014, R045 |
| PD-02 | תהליך עיצוב | R012 |
| PD-03 | דרישות ואילוצים | R050 |
| PD-04 | ארכיטקטורת מידע | R040 |
| PD-05 | תהליכי משתמש | R013 |
| PD-06 | רעיונאות וחלופות | R012 |
| PD-07 | Wireframes ופרוטוטייפ | R010 |
| PD-08 | דפוסי אינטראקציה | R016, R044 |
| PD-09 | מצבי מערכת | R004, R030 |
| PD-10 | תעדוף ו-MVP | R051 |
| PD-11 | מדדי מוצר ואיטרציה | R014, R047 |
| PD-12 | שיתוף פעולה ומסירה | R002, R050 |
| PD-13 | חשיבה מערכתית ושירותים | R013 |
| UI-01 | קומפוזיציה והיררכיה | R015 |
| UI-02 | טיפוגרפיה | פער לסקירה |
| UI-03 | צבע | R015 |
| UI-04 | Layout וריווח | R015, R039 |
| UI-05 | איקונוגרפיה ודימויים | R053 |
| UI-06 | רספונסיביות | R025, R039 |
| UI-07 | רכיבי ממשק | R018, R020 |
| UI-08 | מצבי רכיבים ואינטראקציות | R021, R023 |
| UI-09 | יסודות Design System | R052 |
| UI-10 | בנייה ותחזוקת רכיבים | R052 |
| UI-11 | Figma ככלי עבודה | R039 |
| UI-12 | ביקורת UI ואיכות | R011 |
| UI-13 | Design Systems מתקדמים | R052 |
| CX-01 | הבנת סביבת עבודה | R016, R017 |
| CX-02 | מודל נתונים למעצבים | פער לסקירה |
| CX-03 | טבלאות עתירות מידע | R018, R020 |
| CX-04 | חיפוש וסינון | R020 |
| CX-05 | טפסים ותהליכים מורכבים | R021, R044 |
| CX-06 | פעולות על רשומות | R018, R020 |
| CX-07 | תפקידים והרשאות | פער לסקירה |
| CX-08 | Dashboards וויזואליזציה | R014, R019 |
| CX-09 | Workflows ותהליכי סטטוס | פער לסקירה |
| CX-10 | התאמה למשתמשים מנוסים | R016 |
| CX-11 | זמן אמת ועבודה משותפת | פער לסקירה |
| CX-12 | תכנון תפעולי מתקדם | R016, R017 |
| AX-01 | יסודות הכלה | R022, R038 |
| AX-02 | WCAG | R022 |
| AX-03 | נגישות חזותית | R022 |
| AX-04 | קלט וניווט | R022, R023 |
| AX-05 | סמנטיקה וטכנולוגיות מסייעות | R022, R023 |
| AX-06 | תוכן ומדיה | R022 |
| AX-07 | נגישות קוגניטיבית | R022 |
| AX-08 | RTL וטקסט דו-כיווני | R025, R026 |
| AX-09 | לוקליזציה | פער לסקירה |
| AX-10 | בדיקות נגישות | R024 |
| AX-11 | נגישות מתקדמת | R022, R023 |
| CW-01 | יסודות כתיבה | R027, R028, R029 |
| CW-02 | מינוח ושמות | R029 |
| CW-03 | טפסים והנחיות | R021, R028, R030, R044 |
| CW-04 | משוב ומצבי מערכת | R028, R030 |
| CW-05 | פעולות רגישות | פער לסקירה |
| CW-06 | Voice & Tone | R027, R029 |
| CW-07 | כתיבה בעברית | R026, R027, R028 |
| CW-08 | ארכיטקטורת תוכן | פער לסקירה |
| CW-09 | הערכת תוכן | פער לסקירה |
| LS-01 | ניתוח לומדים | R031, R046 |
| LS-02 | מיפוי מיומנויות | R001, R002, R032, R046 |
| LS-03 | תכנון הוראה | R032, R033, R046 |
| LS-04 | למידה וקוגניציה | R031, R037 |
| LS-05 | הנגשת ידע למתחילים | R031, R035, R037 |
| LS-06 | תרגול וזיכרון | R035, R036, R037 |
| LS-07 | הערכה | R033, R034 |
| LS-08 | מחוונים ומשוב | R031, R034 |
| LS-09 | למידה עצמאית | R031, R035, R036 |
| LS-10 | עיצוב חוויית למידה | R038 |
| LS-11 | שיפור הכשרה | פער לסקירה |
| LS-12 | שימוש ב-AI בהוראה | R054 |
| X-01 | אתיקה, פרטיות, אבטחה ו-dark patterns | R001, R009, R041 |
| X-02 | עבודה מקצועית, ביקורת ותקשורת | R002, R050 |
| X-03 | AI literacy למעצבים ועיצוב מוצרי AI | R001, R054 |
| X-04 | אוריינות טכנולוגית למעצבים | פער לסקירה |
| X-05 | ניהול ידע ומקורות | R055 |
| X-06 | חשיבה ביקורתית ותיעוד החלטות | R055 |

## תיעוד

נתיב מוצע: `sources/registry.yaml`. מקור האמת העתידי הוא הריפו לאחר חיבור. לא נכתבו Skills, לא הותקנו כלים ולא הועלה לריפו.


## RB-LS-01 — עדכון
61 רשומות מקור (55 במלאי המקורי + 6). הכיסוי הראשוני לעיל היסטורי; registry.yaml הוא המקור העדכני. עומק הסקירה אינו אישור גורף.
- R056 — [Cognitive Architecture and Instructional Design: 20 Years Later](https://doi.org/10.1007/s10648-019-09465-5) — section_reviewed
- R057 — [Cognitive-Load Theory: Methods to Manage Working Memory Load in the Learning of Complex Tasks](https://doi.org/10.1177/0963721420922183) — section_reviewed
- R058 — [Improving Students’ Learning With Effective Learning Techniques](https://doi.org/10.1177/1529100612453266) — screened
- R059 — [Test-Enhanced Learning](https://doi.org/10.1111/j.1467-9280.2006.01693.x) — screened
- R060 — [Spacing Effects in Learning](https://doi.org/10.1111/j.1467-9280.2008.02209.x) — screened
- R061 — [Transfer of test-enhanced learning](https://pubmed.ncbi.nlm.nih.gov/29733621/) — screened
סטטוסים: R031 full_text_reviewed; R032 full_text_reviewed; R033 full_text_reviewed; R035 section_reviewed; R036 section_reviewed; R037 screened. ראו [סקירות](reviews/RB-LS-01.md).

## v0.3 — RB-LS-01 follow-up (2026-12-08)
66 רשומות R. נוספו R062–R066; עומק הסקירה של R036/R058/R061 עודכן. הרישום הקנוני הוא YAML; הנתונים הקודמים הם תמונת מצב היסטורית. section_reviewed = סעיפים נבחרים בלבד, לא טקסט מלא.
- R062 — [Retrieval Practice Consistently Benefits Student Learning](https://doi.org/10.1007/s10648-021-09595-9) — סקירה שיטתית של תרגול שליפה בכיתה; לא הכשרה מקוונת עצמאית
- R063 — [When Problem Solving Followed by Instruction Works: Evidence for Productive Failure](https://doi.org/10.3102/00346543211019105) — ראיה מסייגת לסדר הוראה לפני פתרון; בעיקר מתמטיקה ופיזיקה
- R064 — [Transfer of Training: A Meta-Analytic Review](https://doi.org/10.1177/0149206309352880) — העברת הכשרה לעבודה; קשרים עם סביבת עבודה ומוטיבציה; תקציר בלבד
- R065 — [Similarity matters: A meta-analysis of interleaved learning and its moderators](https://pubmed.ncbi.nlm.nih.gov/31556629/) — שילוב בעיות והבדלים בין סוגי חומר; תקציר בלבד
- R066 — [Distributed practice in verbal recall tasks: A review and quantitative synthesis](https://doi.org/10.1037/0033-2909.132.3.354) — מטא-אנליזה ממוקדת בזיכרון מילולי; תקציר בלבד

## v0.4 — RB-LS-02 (2026-12-08)
74 רשומות R במאגר; נוספו R067–074. R034 נסקר בסעיפים. הנתונים הקודמים היסטוריים. YAML קנוני; אין אישור גורף לידע.
- R067 — [Formative vs Summative Assessment](https://www.cmu.edu/teaching/assessment/basics/formative-summative.html) — מטרות הערכה מעצבת ומסכמת (section_reviewed)
- R068 — [The Power of Feedback Revisited](https://doi.org/10.3389/fpsyg.2019.03087) — הבדלים בין סוגי משוב, תוצאות והטרוגניות (section_reviewed)
- R069 — [Effects of Rubrics on Academic Performance, Self-Regulated Learning, and Self-Efficacy](https://doi.org/10.1007/s10648-023-09823-4) — השפעת מחוונים על ביצועים, ויסות עצמי ומסוגלות (section_reviewed)
- R070 — [Focus on Formative Feedback](https://doi.org/10.3102/0034654307313795) — משוב ממוקד, עיתוי ורמזים (section_reviewed)
- R071 — [A Critical Review of Research on Student Self-Assessment](https://doi.org/10.3389/feduc.2019.00087) — הערכה עצמית לצורך תיקון ולא רק ציון (section_reviewed)
- R072 — [Designing for authentic assessment: a scoping review](https://doi.org/10.1007/s10734-025-01588-9) — ממדי אותנטיות, אתגר, קריטריונים ומשוב (section_reviewed)
- R073 — [Assessing 21st Century Skills: Measurement Considerations](https://www.ncbi.nlm.nih.gov/books/NBK84220/) — תוקף, מהימנות והוגנות בהערכה (section_reviewed)
- R074 — [The use of scoring rubrics: Reliability, validity and educational consequences](https://doi.org/10.1016/j.edurev.2007.05.002) — מחוונים, עקביות ותוקף (screened)

## v0.5 — RB-HF-01 source intake (2026-12-08)
82 רשומות R; 8 מועמדים חדשים ו-5 מקורות קיימים נבדקו בהיקף המפורט ב-[סקירה](reviews/RB-HF-01.md). YAML קנוני; סטטוסים קודמים היסטוריים. אין אישור תוכן אוטומטי.
- R001: full_text_reviewed (entire_HCI_CS_Core_web_page_only).
- R003: full_text_reviewed (entire_short_article).
- R004: screened (selected_sections_1_3_4_5_6_7_8_9_10; not_full_text).
- R012: screened (framework_process_and_principles; not_full_site).
- R045: full_text_reviewed (main_service_standard_point_1_text_only).
- R075 — [Introduction to Human-Computer Interaction — Chapter 33: Design processes](https://doi.org/10.1093/oso/9780192864543.003.0033) — השוואת תהליכי עיצוב, איטרציה והנדסת שימושיות; נבדקו סעיפים 33.1 ותחילת 33.2; לא כל הפרק; אינו מחקר השוואתי.
- R076 — [Introduction to Human-Computer Interaction — Chapter 1](https://academic.oup.com/book/60808/chapter/528998676) — מיפוי HCI, UX ושימושיות; תוצאת חיפוש בלבד; פתיחת הפרק נכשלה.
- R077 — [ISO 9241-11:2018 — Usability: Definitions and concepts](https://www.iso.org/standard/63500.html) — הפניה ביבליוגרפית לתקן שימושיות; דף קטלוג בלבד; התקן המלא לא נרכש; אין אימות סעיפים.
- R078 — [ISO 9241-210:2019 — Human-centred design for interactive systems](https://www.iso.org/standard/77520.html) — הפניה ביבליוגרפית לתקן עיצוב ממוקד אדם; דף קטלוג בלבד; התקן המלא לא נרכש; אין אימות סעיפים.
- R079 — [Heuristic evaluation of user interfaces](https://doi.org/10.1145/97243.97281) — מקור היסטורי ראשוני להערכה היוריסטית; תקציר בלבד; DOI open failed; אין להסיק שיעורי איתור או גודל צוות.
- R080 — [The Evaluator Effect: A Chilling Fact About Usability Evaluation Methods](https://www.tandfonline.com/doi/abs/10.1207/S15327590IJHC1304_05) — מקור מסייג בנוגע לשונות בין מעריכים; תקציר בלבד; לא נבדקו שיטות ומדדים; קיימת גם גרסת פרסום 2003, לא ראיה עצמאית.
- R081 — [UX – אפיון ועיצוב חווית משתמש](https://campus.gov.il/course/digitaltech-gov-ux-he/) — מועמד ללמידה עצמאית בעברית; רק דף קטלוג אותר; תוכן, משך, דרישות, עלות והרשמה טרם אומתו.
- R082 — [UI – עיצוב ממשק משתמש](https://campus.gov.il/course/digitaltech-gov-ui-he/) — מועמד לחיזוק עיצוב חזותי ומיומנויות ממשק בעברית; רק דף קטלוג אותר; תוכן, משך, דרישות, עלות והרשמה טרם אומתו.
תיקון תחביר קיים: LS-11 כלל source_ids ריק לצד R064; תוקן לרשימה תקינה בהתאם לשיוך המקור הקיים.

## v0.6 — RB-LS-03
91 רשומות R, כולל 8 מקורות שנוספו במקביל בשיחת המקורות ו-9 מקורות לאצווה זו. 13 מועמדי E. נשמרו R075–082 הקיימים; האצווה קיבלה R083–091. YAML קנוני. אין אישור גורף.
- R083 — [Performance-Based Prior Knowledge Assessments](https://www.cmu.edu/teaching/assessment/priorknowledge/performancebased.html)
- R084 — [Prior Knowledge Self-Assessments](https://www.cmu.edu/teaching/assessment/priorknowledge/selfassessments.html)
- R085 — [Domain-specific prior knowledge and learning: A meta-analysis](https://doi.org/10.1080/00461520.2021.1939700)
- R086 — [Toward an understanding of when prior knowledge helps or hinders learning](https://www.nature.com/articles/s41539-021-00103-w)
- R087 — [What is an occupational standard?](https://occupational-maps.skillsengland.education.gov.uk/what-is-an-occupational-standard/)
- R088 — [A Review of Self-regulated Learning: Six Models and Four Directions for Research](https://doi.org/10.3389/fpsyg.2017.00422)
- R089 — [Supporting Self-Regulated Learning in Distance Learning Contexts at Higher Education Level](https://doi.org/10.3389/fpsyg.2021.792422)
- R090 — [Self-regulated learning training programs enhance university students’ academic performance, self-regulated learning strategies, and motivation](https://doi.org/10.1016/j.cedpsych.2021.101976)
- R091 — [Learning Styles: Concepts and Evidence](https://pubmed.ncbi.nlm.nih.gov/26162104/)
- E10–E13: [מועמדים פדגוגיים](external-reviews/RB-LS-03-candidates.md).

## v0.7 — RB-LS-04 (2026-12-08)
100 R records. תשעה מקורות חדשים, R038/R054 נבדקו מחדש בהיקף מוגבל; YAML קנוני. אין אישור מחייב.
- R092 — [Unraveling Challenges with the Implementation of Universal Design for Learning](https://doi.org/10.1007/s10648-024-09860-7) — screened; קושי בתפעול ובהגדרה של UDL; תקציר מו״ל בלבד
- R093 — [Multimedia learning principles in different learning environments: a systematic review](https://doi.org/10.1186/s40561-022-00200-2) — section_reviewed; הבדלים בין עקרונות מולטימדיה ותוצאות; רוב מחקרי מעבדה/סטודנטים
- R094 — [Improving instructional video design: A systematic review](https://doi.org/10.14742/ajet.7296) — screened; תקציר והמלצות מו״ל; 113 מאמרים; לא בדיקת שיטה מלאה
- R095 — [Multimedia Design for Learning: An Overview of Reviews With Meta-Meta-Analysis](https://doi.org/10.3102/00346543211052329) — screened; תמיכה בעקרונות מולטימדיה; דף מלא חסום
- R096 — [Evaluate Training: Measuring Effectiveness](https://www.cdc.gov/training-development/php/about/evaluate-training-measuring-effectiveness.html) — section_reviewed; הערכת למידה והעברה לפני, אחרי ובמעקב; הנחיה ולא ניסוי סיבתי
- R097 — [Generative AI without guardrails can harm learning: Evidence from high school mathematics](https://doi.org/10.1073/pnas.2422633122) — section_reviewed; תרגול נתמך מול מבחן ללא AI; בית ספר יחיד במתמטיקה
- R098 — [AI tutoring outperforms in-class active learning](https://doi.org/10.1038/s41598-025-97652-6) — section_reviewed; מבחני למידה לאחר שיעור פיזיקה; לא שימור ארוך או UX
- R099 — [Generative AI in computing education: A systematic review and a framework for responsible integration](https://doi.org/10.1016/j.caeai.2026.100677) — screened; השלמת משימה מול הבנה בתכנות; תוצאות חיפוש בלבד; לא ראיה יחידה
- R100 — [Can large language models reproduce higher education grade bands?](https://doi.org/10.1080/02602938.2026.2734796) — screened; כיול והטיות בציוני כתיבה; תוצאות חיפוש בלבד; לא בדיקת UI

## v0.8 — RB-UI-01 (2026-12-08)
113 רשומות R; 13 חדשות, 4 קיימות נסקרו בהיקף מוגבל. YAML קנוני; screened/in_review, לא אישור טענות. [סקירה](reviews/RB-UI-01.md); [העברה לפיילוט](../docs/handoffs/SRC-01-pilot.md).
- R101 — [Typography — Style strategies](https://www.carbondesignsystem.com/building-blocks/foundations/typography/style-strategies) — טיפוגרפיה תפעולית מול שיווקית ועריכתית; דפוס מערכת, לא הוכחת עליונות או התאמה לעברית.
- R102 — [Spacing — Overview](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview) — סולמות ריווח, טוקנים וצפיפות; ערכים ספציפיים למערכת.
- R103 — [Spacing](https://design-system.service.gov.uk/styles/spacing/) — סולמות קבועים ורספונסיביים; שירותים בריטיים; לא ראיה לסולם מיטבי.
- R104 — [Color — Overview](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview) — צבע לפי תפקיד וטוקנים; דפוס מערכת, לא תקן נגישות.
- R105 — [Icons — Guidelines](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines) — גודל, יישור, צבע, שטח לחיצה; הדף מזכיר v10; 44px ו-4.5:1 אינם דרישות WCAG אוניברסליות לאייקונים.
- R106 — [Icon Usability: When and How to Evaluate Digital Icons](https://www.nngroup.com/articles/how-to-test-digital-icons/) — זיהוי צורה מול הבנת משמעות; דוגמאות מחקריות, לא אומדן אפקט או כלל שכל אייקון מחייב תווית.
- R107 — [Testing Visual Design: A Comprehensive Guide](https://www.nngroup.com/articles/testing-visual-design/) — הערכה חזותית לעומת ביצוע משימה; מדריך שיטות, לא הוכחה שמבחן העדפה משקף שימושיות.
- R108 — [Hebrew Layout Requirements](https://www.w3.org/International/hlreq/) — כתב עברי, הדגשה וניקוד; טיוטה לקראת Working Group Note, לא תקן או מחקר גודל גופן.
- R109 — [A century of Gestalt psychology in visual perception: I. Perceptual grouping and figure-ground organization](https://pubmed.ncbi.nlm.nih.gov/22845751/) — בסיס מחקרי לקיבוץ תפיסתי ודמות-רקע; לא נקרא טקסט מלא; אין להסיק כלל מספרי או העברה ישירה לממשק.
- R110 — [The influence of clutter on real-world scene search: evidence from search efficiency and eye movements](https://pubmed.ncbi.nlm.nih.gov/19271902/) — עומס חזותי וחיפוש בסצנות; תקציר בלבד; סצנות אינן מסכי תוכנה; אין להסיק שכל מידע צריך להסתיר.
- R111 — [Understanding SC 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) — ניגודיות טקסט והגדרת טקסט גדול; הסבר לא נורמטיבי; לא אימות תאימות.
- R112 — [Understanding SC 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) — ניגודיות רכיבים וגרפיקה; הסבר לא נורמטיבי; חריגים ותחולה טעונים בדיקה.
- R113 — [Understanding SC 1.4.12 Text Spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) — עמידות תוכן לשינוי מרווחי טקסט; לא סולם ברירת מחדל; לבדוק חריגי כתב.
- עומק קריאה עודכן: R015, R053, R022, R082. UI-02 קיבל מיפוי ראשוני.

## v0.9 — KM-08 cross-review (2026-12-08)
116 R records; 3 sources added for 4C/ID. E10–E13 reviewed at selected-file level; no adoption. See [audit](../docs/research/KM-08-cross-review.md).
- R114 — [About 4C/ID](https://sites.google.com/view/4cid/about-4cid) — section_reviewed; הגדרת ארבעה רכיבים; עמוד מידע, לא מחקר יעילות
- R115 — [Implementing the four-component instructional design model in professional development programs: a systematic review with a focus on teachers](https://doi.org/10.3389/feduc.2025.1631375) — section_reviewed; 55 פריטים; אומדן לפני/אחרי ב-12 מחקרים בלבד, שונות גבוהה וללא בידוד סיבתיות
- R116 — [The Four-Component Instructional Design (4C/ID) Model in Higher Education: A Systematic Literature Review](https://doi.org/10.53761/dcf7nr70) — screened; תקציר בלבד; 14 מחקרים, רובם מעין ניסויים; לא נבדק PDF

## v0.10 — RB-CX-01 (2026-12-08)
132 רשומות R; 16 מועמדים חדשים, 3 קיימים נבדקו בסעיפים. YAML קנוני; screened/in_review. כל 12 אשכולות CX ממופים ראשונית, לא כיסוי מלא או אישור טענות. [סקירה](reviews/RB-CX-01.md).
- R117 — [UX Strategies for Complex-Application Design](https://www.nngroup.com/articles/strategies-complex-application-design/) — התאמת שיטות UX להקשרים מורכבים; מדריך מקצועי, לא מחקר השוואתי ולא אימות שכל השיטות יעילות.
- R118 — [Table — Design guidelines](https://www.patternfly.org/components/table/design-guidelines/) — טבלאות צפופות, סוגי טבלאות; בחירת צפיפות תלויה במשימות, לא הוכחת יעילות.
- R119 — [Filters — Design guidelines](https://www.patternfly.org/patterns/filters/design-guidelines/) — סינון תכונות, תוויות, לוגיקה וטריגרים; OR בין ערכי שדה בדוגמה אינו כלל לכל סינון; יש להגדיר AND/OR.
- R120 — [Bulk selection](https://www.patternfly.org/patterns/bulk-selection/) — בחירה בעמוד נוכחי לעומת כלל העמודים, מנייה; היקף הבחירה חייב להיות מפורש; התמדה אחרי פעולה היא בחירת PatternFly.
- R121 — [Draft Handling (v1.139)](https://www.sap.com/design-system/fiori-design-web/v1-139/foundations/best-practices/global-patterns/object-handling/draft-handling) — טיוטות, שמירה, נעילות, מחיקה חלקית; גרסה מסוימת, לא טענה שהיא האחרונה; נעילה ומחיקה הן החלטות מימוש.
- R122 — [What is an Entity Relationship Diagram?](https://www.ibm.com/think/topics/entity-relationship-diagram) — ישויות, מאפיינים, קשרים וקרדינליות; מדריך ספק טכנולוגי; לא כל מודל מוצר הוא סכמת מסד נתונים.
- R123 — [Role-based access control (RBAC) — Glossary](https://csrc.nist.gov/glossary/term/role_based_access_control) — הגדרות תפקיד והרשאה; מילון המפנה לתקנים; אינו מדריך UI או הוכחת אבטחה.
- R124 — [Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — הפרדת UI מאכיפת הרשאה, בדיקת הרשאה והקשר; מדריך אבטחה, לא הכרעה האם להסתיר או להשבית כפתור; נדרש מומחה אבטחה.
- R125 — [Complete multiple tasks](https://design-system.service.gov.uk/patterns/complete-multiple-tasks/) — רשימת משימות, סטטוס ושגיאות; שירותים ציבוריים; לא כל תהליך מתאים לרשימת משימות.
- R126 — [Error summary](https://design-system.service.gov.uk/components/error-summary/) — סיכום שגיאות וקישור לשדות; דפוס GOV.UK; התאמה לטופס מרובה שלבים דורשת בדיקה.
- R127 — [States and transitions in Stately’s editor](https://stately.ai/docs/editor-states-and-transitions) — מצבים, אירועים, מעברים, מצבים התחלתיים וסופיים; תיעוד כלי מסוים; אפשר ללמוד ללא חשבון או שימוש בכלי; לא פורמליזציה מלאה.
- R128 — [Manage concurrency in Blob Storage](https://learn.microsoft.com/en-us/azure/storage/blobs/concurrency-manage) — התנגשות עדכונים, גרסאות ונעילה; דוגמת Azure Blob בלבד; אינה קובעת UX לפתרון קונפליקט.
- R129 — [Choosing a chart type](https://service-manual.ons.gov.uk/data-visualisation/chart-types/choosing-a-chart-type) — סוג תרשים לפי קשר בנתונים, השוואה וקווי בסיס; הנחיות לתקשורת סטטיסטית, לא כל דאשבורד תפעולי.
- R130 — [Crowdsourcing Graphical Perception: Using Mechanical Turk to Assess Visualization Design](https://idl.uw.edu/papers/crowdsourcing-graphical-perception) — מחקר על תפיסה גרפית ושחזור ניסויים; תקציר בלבד; אין הסקת גודל אפקט או סדר עדיפות מוחלט; PDF linked not reviewed.
- R131 — [Designing for Long Waits and Interruptions](https://www.nngroup.com/articles/designing-for-waits-and-interruptions/) — המתנה, הפרעות, חזרה למשימה והיסטוריה; מדריך, לא ראיה כמותית; אי אפשר להציג ETA מדויק ללא נתונים.
- R132 — [Best Practices for Designing SAP Fiori Apps (v1.145)](https://www.sap.com/design-system/fiori-design-web/v1-145/discover/sap-products/sap-s4hana-only/best-practices-for-designing-sap-fiori-apps) — מבנה עמודי רשימה ופרטי אובייקט, דפוסים כלליים; S/4HANA-specific; לא דפוס חובה לכל מערכת; גרסה מצוינת לא נטען שהיא האחרונה.
- עומק קריאה עודכן: R016/R017/R018.

## v0.11 — RB-PD-UR-01 (2026-12-08)
147 R records; 15 new screened candidates. [Review](reviews/RB-PD-UR-01.md); [pilot handoff](../docs/handoffs/SRC-01-pilot.md). No claim approval.
- R133 — [How the discovery phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works) — הגדרת בעיה, הקשר, אילוצים והחלטה אם להתקדם; הקשר שירות ציבורי בריטי; לא תהליך חובה או הוכחת אפקט.
- R134 — [Learning about users and their needs](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs) — עקיבות בין צורך משתמש ל-user story; סיווג צורכי שירות; לא מחקר אמפירי או תבנית אוניברסלית.
- R135 — [Problem Statements in UX Discovery](https://www.nngroup.com/articles/problem-statements/) — ניסוח ומיקוד הבעיה ללא קיבעון לפתרון; מסגרת מקצועית, לא הוכחה שהבעיה אכן קיימת.
- R136 — [Everyone Can Do Continuous Discovery—Even You! Here’s How](https://www.producttalk.org/getting-started-with-discovery/) — הזדמנויות, יעדים, פתרונות ובדיקת הנחות; מתודולוגיית גוף מסחרי; לא ניסוי השוואתי; אין לחייב קורס או תדירות קבועה.
- R137 — [Opportunity Solution Tree](https://www.producttalk.org/glossary-discovery-opportunity-solution-tree/) — ארבע רמות במיפוי הזדמנויות ופתרונות; אותה שיטה כמו המקור הקודם, לא ראיה עצמאית.
- R138 — [Plan user research for your service](https://www.gov.uk/service-manual/user-research/plan-user-research-for-your-service) — שאלות מחקר, קבוצות משתמשים, מספר משתתפים והכלה; הנחיות תפעוליות; טווחי משתתפים אינם חישוב מדגם או הוכחת רוויה.
- R139 — [Contextual research and observation](https://www.gov.uk/service-manual/user-research/contextual-research-and-observation) — תצפית בסביבת שימוש והשפעת שאלות על התנהגות; קריאה מוגבלת; לא ראיה סיבתית או מדריך מקיף לאתנוגרפיה.
- R140 — [Analyse a research session](https://www.gov.uk/service-manual/user-research/analyse-a-research-session) — קיבוץ תצפיות, פרשנות והחלטות; סינתזה צוותית יישומית; לא זהה ל-reflexive thematic analysis או אימות אובייקטיבי.
- R141 — [Writing Survey Questions](https://www.pewresearch.org/writing-survey-questions/) — ניסוח שאלון, סדר, בדיקה מקדימה והשוואה לאורך זמן; מחקר דעת קהל; לא מדריך גודל מדגם, ולא הוכחה לתקפות סקר UX מסוים.
- R142 — [Sample Size in Qualitative Interview Studies: Guided by Information Power](https://pubmed.ncbi.nlm.nih.gov/26613970/) — בחירת מדגם איכותני לפי מטרת המחקר ואיכות המידע; תקציר בלבד; מסגרת מתודולוגית ולא נוסחת מדגם או מחקר שימושיות.
- R143 — [Sample sizes for saturation in qualitative research: A systematic review of empirical tests](https://www.sciencedirect.com/science/article/pii/S0277953621008558) — רוויה במחקר איכותני והקשר המדגם; תקציר מאונדקס בלבד; אוכלוסיות הומוגניות ושאלות ממוקדות; אין כלל מספרי ל-UX.
- R144 — [Tree Testing: Evaluate Menu Labels and Categories](https://www.nngroup.com/articles/tree-testing/) — בדיקת היררכיית ניווט ללא תלות בעיצוב חזותי; בודק מבנה ותוויות, לא ממשק שלם; אין חובה לכלי מסחרי.
- R145 — [Service Blueprints: Definition](https://www.nngroup.com/articles/service-blueprints-definition/) — פעולות משתמש, frontstage, backstage ותהליכי תמיכה; מפת שירות תלויה בהקשר וראיות; לא מחקר השוואתי.
- R146 — [Making prototypes](https://www.gov.uk/service-manual/design/making-prototypes) — בחירת נאמנות אב טיפוס לפי שאלת הבדיקה; העדפת code prototype בהקשר GOV.UK; לא דרישה לקוד או מחקר סיבתי.
- R147 — [How the alpha phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works) — בדיקת הנחות מסוכנות וחלופות לפני מימוש; תהליך שירות ציבורי; לא חובה לאמץ שלבים או משכי זמן.

## v0.12 — RB-AX-01 (2026-12-08)
162 R records; 15 new screened candidates and 5 existing records revisited. All 11 AX clusters now have initial mapping, not full coverage. [Review](reviews/RB-AX-01.md).
- R148 — [Accessibility Principles](https://www.w3.org/WAI/fundamentals/accessibility-principles/) — יסודות נגישות והקשר בין רכיבים ותקנים; מבוא, לא תחליף לבדיקה לפי קריטריונים.
- R149 — [Digital Accessibility Foundations — Free Online Course](https://www.w3.org/WAI/courses/foundations-course/) — קורס עצמאי למעצבים וללא רקע טכני; דף הקורס בלבד; 16–20 שעות לפי ספק, מסלול audit חינמי, הרשמה לא נוסתה; לפי דף קנוני זמין לפחות עד מרץ 2027; אין להוסיף שעות אוטומטית.
- R150 — [Read Me First — ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/) — שימוש מושכל ב-ARIA ותמיכה בטכנולוגיות מסייעות; מדריך לא נורמטיבי; דוגמאות אינן ערובה לתאימות.
- R151 — [Grid (Interactive Tabular Data and Layout Containers) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/grid/) — הבחנה בין טבלה ל-grid אינטראקטיבי, ניווט ועריכה; בחירת grid תלויה בצורך; לא כל טבלה היא grid; נדרש יישום ובדיקת מקלדת וקורא מסך.
- R152 — [Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) — ניהול פוקוס במודאל והחלטות על פוקוס ראשוני; הקשר ותוכן משפיעים על פוקוס ראשוני; לא בדיקת מימוש.
- R153 — [Easy Checks — A First Review of Web Accessibility](https://www.w3.org/WAI/test-evaluate/preliminary/) — בדיקת נגישות בסיסית למתחילים; בדיקה ראשונית בלבד; קיימת טיוטת גרסה חדשה; לא אימות תאימות.
- R154 — [Involving Users in Evaluating Web Accessibility](https://www.w3.org/WAI/test-evaluate/involving-users/) — שילוב משתמשים עם מוגבלות בהערכה לצד בדיקת תקן; מחקר עם משתמשים אינו מכסה לבדו את התקן; לא מדגם מייצג.
- R155 — [An alt Decision Tree](https://www.w3.org/WAI/tutorials/images/decision-tree/) — בחירת חלופה טקסטואלית לפי תפקיד התמונה; נדרש לשקול הקשר; לא כל התמונות דורשות תיאור, לא כל תרשים מסתפק ב-alt קצר.
- R156 — [Captions/Subtitles](https://www.w3.org/WAI/media/av/captions/) — כתוביות נגישות לעומת תרגום ותמלול; סוג מדיה ותוכן קובעים תחולה; יש לבדוק קריטריון נורמטיבי בנפרד.
- R157 — [Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/) — חסמים קוגניטיביים ושיתוף משתמשים; הנחיות משלימות ולא דרישות WCAG; אין להכליל לכל מוגבלות או להסתמך על מספרי זיכרון ללא מחקר.
- R158 — [Localization vs. Internationalization](https://www.w3.org/International/questions/qa-i18n.var) — לוקליזציה לעומת תשתית בינאום; הגדרה כללית; אינה מפרט מימוש או מחקר שימושיות.
- R159 — [Date/Time Charts: Hebrew — CLDR 50](https://unicode.org/cldr/charts/50/verify/dates/he.html) — תצוגת תאריכים, מערכות ספרות וכיוון פסקה בעברית; גרסה מסוימת; דוגמאות CLDR ולא העדפת משתמש מוכחת; אין להסיק שכל מוצר צריך לוח עברי.
- R160 — [Right to left — Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/right-to-left) — היפוך ממשק ואייקונים לפי משמעות; הנחיות Apple, לא תקן אוניברסלי; גוף הדף לא נגיש בבדיקה.
- R161 — [ת״י 5568 חלק 1 — נגישות אתרי אינטרנט (ספטמבר 2023)](https://www.gov.il/BlobFolder/legalinfo/israeli_accessibility_standards_pdf/he/sitedocs_si-5568-1-september-2023.pdf) — אסמכתה ישראלית, הקשר ל-WCAG 2.0 והתוספות הלאומיות; מהדורת 2023 בלבד; לא בדיקת כל הסעיפים, תיקונים או תחולה משפטית; לא קביעה שזו המהדורה האחרונה.
- R162 — [נגישות אינטרנט — מידע ממשלתי](https://www.gov.il/he/Departments/Topics/internet_accessibility) — אינדקס עברי להנחיות, שאלות נפוצות ותקנים; אינדקס בלבד, לא אסמכתה מספקת לחובת אתר מסוים; נדרשת בדיקת הדין והתיקונים.

## v0.13 — RB-HF-01/02
174 R records at commit; 12 added or reconciled from draft and current research. Draft IDs remapped {"R148":"R163","R149":"R164","R150":"R165","R151":"R166","R152":"R167","R153":"R168"}. No blanket validation.
- R169 — [The Magical Mystery Four: How is Working Memory Capacity Limited, and Why?](https://pmc.ncbi.nlm.nih.gov/articles/PMC2864034/) — screened
- R170 — [Design as Communication](https://jnd.org/design-as-communication/) — section_reviewed
- R171 — [Affordances and Design](https://jnd.org/affordances-and-design/) — section_reviewed
- R172 — [Help Users Understand What Things are and How to Use Them](https://www.w3.org/WAI/WCAG2/supplemental/objectives/o1-understandable/) — full_text_reviewed
- R173 — [Ensure Processes Do Not Rely on Memory](https://www.w3.org/WAI/WCAG2/supplemental/objectives/o6-memory/) — full_text_reviewed
- R174 — [Understanding SC 4.1.3: Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) — section_reviewed

## v0.14 — RB-CW-01 (2026-12-09)
187 R records; 13 new screened, three existing depth updates. 9/9 CW clusters initially mapped, not comprehensive. [Review](reviews/RB-CW-01.md).
- R175 — [Writing style — Windows apps](https://learn.microsoft.com/en-us/windows/apps/design/style/writing-style) — כתיבה לממשק, פעולות, הודעות שגיאה, קול וטון; הנחיות Windows באנגלית; מגבלות אורך, פיסוק ו-capitalization אינן כללים אוניברסליים.
- R176 — [Windows Admin Center UI text and design style guide](https://learn.microsoft.com/en-us/windows-server/manage/windows-admin-center/extend/guides/ui-text-style-guide) — כתיבה במערכת ניהול מקצועית; עזרה בהקשר; הודעות ופעולות; הנחיות מוצר; לא לאמץ סדר כפתורים או הומור אוטומטית בעברית.
- R177 — [Notifications — Patterns](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications) — דחיפות, הפרעה, פעולה אופציונלית/נדרשת, הודעות יזומות; דפוס מערכת; הפניות ל-AAA אינן דרישות AA; לא הוכחת ספי דחיפות.
- R178 — [Notification — Component guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/notification/guidelines) — מבנה הודעה, כותרת, גוף, פעולה והבדל inline/toast; אותה מערכת כמו Notifications; לא ראיה עצמאית; מגבלות שורות אינן אוניברסליות.
- R179 — [Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states) — הבחנה בין אין נתונים, אין תוצאות, השלמה, בעיית הרשאה או מערכת; לא כל מצב דורש איור או CTA; שימור מסננים/כותרות תלוי הקשר; אין לחשוף מידע חסום.
- R180 — [Button](https://design-system.service.gov.uk/components/button/) — תווית פעולה מפורשת, פעולות הרסניות ואישור; דפוס שירות ציבורי; לא להוסיף אישור לכל פעולה או להסתמך על צבע בלבד.
- R181 — [Text input](https://design-system.service.gov.uk/components/text-input/) — תוויות, פורמט, רמזים ושגיאות ממוקדות; מיקום ותצורת תוויות הם הנחיות מערכת; לא תקן בפני עצמו.
- R182 — [Create a clear structure for your content](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-structure/) — הקדמת מידע חשוב, כותרות תיאוריות וארגון תוכן; טענות F-pattern ואחוזי קריאה מצטטות NN/g; לא הוערכו ולא להכליל ל-RTL.
- R183 — [Understand content design](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/plan-manage-content/understand-content-design/) — תכנון תוכן ברור ונגיש; הנחיות לפרסום ממשלתי; לא כל עמוד צריך אותה היררכיה.
- R184 — [Testing Content with Users](https://www.nngroup.com/articles/testing-content-websites/) — בדיקת הבנה, משמעות מונחים, תרחיש אמיתי ויכולת להסביר; המלצה מקצועית לא כלי מדידה מתוקף; לא להסיק הבנה מחזרה מילולית בלבד.
- R185 — [Manage existing GOV.UK content](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/plan-manage-content/manage-existing-govuk-content/) — מיפוי תוכן, תחזוקה והסרת תוכן מיושן; כלי Govsearch ותהליך פרסום ספציפיים; לא לחייב כלי או מדדי אתר בלבד.
- R186 — [Use the right tone](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/right-tone/) — פנייה ישירה והבהרת זהות הכותב; כינויי גוף באנגלית אינם פתרון ישיר למגדר בעברית.
- R187 — [מדריך אפיון השפה הממשלתית — מסמך PDF](https://harhayeda.gov.il/media/hnuiplox/1757068613_%D7%9E%D7%93%D7%A8%D7%99%D7%9A_%D7%90%D7%A4%D7%99%D7%95%D7%9F_%D7%A9%D7%A4%D7%94_101124.pdf) — שפה פשוטה במערכות מקצועיות ולשון פנייה בעברית; לא נבדק חזותית ולא נקרא במלואו; לא לאמץ איסוף מגדר או זיהוי אוטומטי; זכויות לא נבדקו.

## v0.15 — RB-DS-01 (2026-12-09)
203 R records; 16 new screened candidates. [Review](reviews/RB-DS-01.md). UI-09/10/12/13 expanded; no claim approval.
- R188 — [Design Tokens Format Module 2025.10](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/) — מפרט חילופי טוקנים, שמות, טיפוסים, קבוצות והפניות; לא W3C Standard או Recommendation; לא תבנית ארכיטקטורה מחייבת; לא נבדק מימוש.
- R189 — [Customize Theme](https://ant.design/docs/react/customize-theme/?locale=en-US) — Seed, Map, Alias, component overrides, theme algorithms; דוקומנטציה חיה עם אפשרויות מגרסה 6; לא אומתה גרסת ספרייה מותקנת; לא כל ארכיטקטורה צריכה שכבות אלה.
- R190 — [Themes — Overview](https://www.carbondesignsystem.com/building-blocks/foundations/themes/overview) — טוקנים לפי שימוש ושינוי ערכים לפי theme; תיעוד Carbon; שינוי טוקן חל רק על רכיבים המחוברים אליו; לא מוכיח חיסכון כמותי.
- R191 — [Design tokens overview](https://www.patternfly.org/foundations-and-styles/design-tokens/overview/) — Palette/Base/Semantic, naming, Figma and CSS; מתייחס ל-PatternFly 6; אין להסיק סנכרון אוטומטי בכל כלי או תאימות נגישות.
- R192 — [Create an accessible and personalized theme and brand with Material Design 3](https://developer.android.com/codelabs/m3-design-theming) — תרגול תפקידים סמנטיים, ערכת צבע, Figma variables; מדריך מעשי בהקשר Material; לא נבדקו קובץ תרגול, תוסף, זמינות הרשאה או כל השיעור; צבע אוטומטי אינו הבטחת נגישות.
- R193 — [SAP Design System (v1.139)](https://www.sap.com/design-system/fiori-design-web/v1-139/discover/sap-design-system/sap-fiori) — רכיבים, דפוסים, floorplans, themes ומפרטים; גרסה נקובה, לא טענה שזו האחרונה; היקף SAP ולא מודל אוניברסלי; מקטעים פנימיים לא נכללו.
- R194 — [Introduction — Radix Primitives](https://www.radix-ui.com/primitives/docs/overview/introduction) — ספריית primitives ללא עיצוב מובנה, התאמה והרכבה; ספריית קוד ולא מערכת עיצוב מלאה; התאמה דורשת עיצוב ובדיקת התנהגות.
- R195 — [Composition — Radix Primitives](https://www.radix-ui.com/primitives/docs/guides/composition) — הרכבת התנהגות על רכיבים ושימור סמנטיקה; API React; לא תרגול קוד חובה; שינוי אלמנט עלול לפגוע בנגישות.
- R196 — [Contribution criteria](https://design-system.service.gov.uk/community/contribution-criteria/) — קריטריונים להצעה ולפרסום רכיבים ודפוסים; תהליך ממשלתי ספציפי; אין לחייב אותה בירוקרטיה בצוות קטן.
- R197 — [USWDS component lifecycle](https://designsystem.digital.gov/components/lifecycle/) — הצעה, בשלות, שחרור והוצאה משימוש; הגדרות של USWDS; שלבים ומשך אינם דרישה אוניברסלית; המשך מחזור החיים לא נקרא במלואו.
- R198 — [Component checklist](https://www.carbondesignsystem.com/getting-started/contributing/component-checklist) — Definition of done, מפרט עיצוב, קוד, בדיקה ותיעוד; סקירה מוגבלת של המבוא והכותרות בלבד; רשימת הבדיקות המלאה טרם הוערכה.
- R199 — [What's a story?](https://storybook.js.org/docs/get-started/whats-a-story/) — תיעוד מצבי רכיב וקלט משתנה בסביבת קוד; Story אינה בהכרח בדיקת התנהגות; דורש קוד של רכיב; לא התקנה או המלצה על stack.
- R200 — [Accessibility tests](https://storybook.js.org/docs/writing-tests/accessibility-testing/) — בדיקות נגישות אוטומטיות של מצבים ושילוב CI; אוטומציה חלקית; לא אישור תאימות; שילוב מסוים תלוי Vite וגרסה.
- R201 — [Visual tests](https://storybook.js.org/docs/writing-tests/visual-testing/) — השוואת צילומי רכיבים ל-baseline; האינטגרציה המתועדת משתמשת ב-Chromatic; תנאי מחיר לא נבדקו; אין המלצה לרכישה; תמונה אינה בדיקת פונקציונליות מלאה.
- R202 — [Design tokens explained](https://atlassian.design/foundations/tokens/design-tokens/) — בחירת טוקן לפי משמעות, מצבים ו-themes; הנחיות Atlassian; לא ראיה אמפירית ליתרונות; ערכות מותג אינן מבטיחות תאימות.
- R203 — [USWDS maturity model](https://designsystem.digital.gov/maturity-model/) — אימוץ הדרגתי ותחזוקת הערכת בשלות; סקירה ממוקדת בסייג העדכניות; גיליון 2020 אינו מומלץ כיום; לא כלי מדידה מתוקף.

## v0.16 — RB-FIG-01 (2026-12-09)
223 R records; 20 new screened candidates and R039 depth update. [Review](reviews/RB-FIG-01.md). Official tutorials, capabilities, entitlement and rights snapshot; no claim approval.
- R204 — [Course overview: Figma Design for beginners (2025)](https://help.figma.com/hc/en-us/articles/30848209492887-Course-overview-Figma-Design-for-beginners-2025) — קורס בסיסי מבוסס פרויקט פורטפוליו; נבדק מבוא בלבד, לא סרטונים או קובץ תרגול; פורסם מאי 2025; ממשק עשוי להשתנות; חשבון נדרש.
- R205 — [FD4B: Navigate Figma Design files](https://help.figma.com/hc/en-us/articles/30925881896727-FD4B-Navigate-Figma-Design-files) — ניווט, סרגלים, שכבות ושמות; ממשק תלוי גרסה; לא נבדקו וידאו/תרגול בפועל.
- R206 — [Frames in Figma Design](https://help.figma.com/hc/en-us/articles/360041539473-Frames-in-Figma-Design) — Frames, nesting and creation; נבדק חלק מהעמוד; פריים אינו מסך מיושם בקוד.
- R207 — [Create and manage pages](https://help.figma.com/hc/en-us/articles/360038511293-Create-and-manage-pages) — ארגון עמודים ומגבלת Starter; עד שלושה עמודים בקובצי צוות Starter; לא להסיק ללא בדיקה לגבי drafts.
- R208 — [Export static designs from Figma](https://help.figma.com/hc/en-us/articles/360040028114-Export-static-designs-from-Figma) — ייצוא שכבות, פורמטים והגדרות; הרשאות עשויות להגביל ייצוא; ייצוא תמונה אינו מסירה מלאה.
- R209 — [Apply constraints to define how layers resize](https://help.figma.com/hc/en-us/articles/360039957734-Apply-constraints-to-define-how-layers-resize) — Constraints ויחס לפריים אב; שכבת ילד בזרימת auto layout משתמשת בכללים אחרים; Ignore auto layout חריג.
- R210 — [Create a responsive card with auto layout and constraints](https://help.figma.com/hc/en-us/articles/18894664907287-Create-a-responsive-card-with-auto-layout-and-constraints) — תרגול גמישות ופריסה מקוננת; נבדקו סעיפים בלבד; אין לחייב כלי AI ליצירת תמונות; אפשר צורה מקומית; קיטום בדוגמה אינו כלל אוניברסלי.
- R211 — [Components collection: Components fundamentals](https://help.figma.com/hc/en-us/articles/39635555294743-Components-collection-Components-fundamentals) — Main component, instances, overrides; נבדק טקסט, לא הסרטון; override ושינוי main תלויי נכס.
- R212 — [Explore component properties](https://help.figma.com/hc/en-us/articles/5579474826519-Explore-component-properties) — Boolean, text, instance swap, variant, slot; Slot מופיע בתיעוד הנוכחי; זכאות מסלול לא אומתה; לא לאחד מצבים המחייבים חיבורי prototype ללא בדיקה.
- R213 — [Create and use variants](https://help.figma.com/hc/en-us/articles/360056440594-Create-and-use-variants) — Variants, sets and selecting values; ריבוי variants עלול להשפיע על ביצועים לפי ספק; אין אומדן; publish בתשלום.
- R214 — [Overview of variables, collections, and modes](https://help.figma.com/hc/en-us/articles/14506821864087-Overview-of-variables-collections-and-modes) — Color/number/string/boolean, aliases, collections, modes, styles; מספר modes לפי מסלול; משתנה אינו בהכרח טוקן סמנטי; Figma Motion מחוץ להיקף.
- R215 — [Create and manage variables and collections](https://help.figma.com/hc/en-us/articles/15145852043927-Create-and-manage-variables-and-collections) — יצירת collections ותחזוקה; נבדקו סעיפים נבחרים; מחיקה יכולה לנתק שימושים; אין לבצע על ספרייה אמיתית.
- R216 — [Components collection: Library fundamentals](https://help.figma.com/hc/en-us/articles/39723547036055-Components-collection-Library-fundamentals) — ספריות, פרסום ושינויים; מקומיים בחינם, פרסום בתשלום; לא נבדק סרטון/ספרייה בפועל.
- R217 — [Guide to prototyping in Figma](https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma) — Flows, starting points and sharing; prototype אינו מימוש מלא או אישור נגישות.
- R218 — [Create and manage prototype flows](https://help.figma.com/hc/en-us/articles/360039823894-Create-and-manage-prototype-flows) — יצירה, הרצה ושיתוף תרחישים; נדרש edit ליצירה; שיתוף לפי הרשאה; לא נבדק בפועל.
- R219 — [Share files and prototypes](https://help.figma.com/hc/en-us/articles/360040531773-Share-files-and-prototypes) — שיתוף קובץ, frame ופרוטוטייפ; הרשאות קובץ/מסלול חלות; לא לפרסם תרגילי לומדים או מידע פרטי.
- R220 — [Guide to Dev Mode in Figma](https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode-in-Figma) — הבנת Dev Mode, inspection, ready for dev; תלוי מסלול ומושב; לא דרישה לתכנות או לרכישה; לא נבדק בממשק.
- R221 — [Compare Figma plans and features](https://help.figma.com/hc/en-us/articles/360040328273-Compare-Figma-plans-and-features) — השוואת Starter ומסלולים בתשלום; מצב לפי תיעוד 2026-12-09; לא נבדק בחשבון; מסלולים משתנים.
- R222 — [Starter plan overview](https://help.figma.com/hc/en-us/articles/13838684089751-Starter-plan-overview) — מגבלות קבצים, תיקיות, היסטוריה והרשאות; 3 Design/Sites יחד בתיקיית צוות, drafts ללא מגבלת מספר; לא הובטחו הרשאות עריכה ל-drafts.
- R223 — [Figma Community copyright and licensing](https://help.figma.com/hc/en-us/articles/360042296374-Figma-Community-copyright-and-licensing) — רישיונות קבצים, plugins/widgets והפצה; רישיון CC BY 4.0 לקבצים חינמיים לפי Figma; לבדוק קובץ ונכסי צד ג; plugins אינם באותו רישיון; AI reuse לא הוערך.

## v0.17 — RB-AI-01 (2026-12-09)
245 R records; 22 new screened candidates. [Review](reviews/RB-AI-01.md). AI literacy, applied research, guidance, tool policies, adjacent X-04 mapping; no claim approval.
- R224 — [Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) — סיכוני מידע שגוי, פרטיות והערכת תוצרים; מסגרת ניהול סיכונים, לא תקן תאימות מחייב או מדריך משפטי; לא נסקרו כל 64 העמודים.
- R225 — [The Effects of Generative AI on Design Fixation and Divergent Thinking](https://hcirxiv.org/2024.chi.1018/) — קיבעון והיקף רעיונאות עם מחולל תמונות; תקציר בלבד, ניסוי בין קבוצות N=60 במשימת רעיונאות חזותית; לא כלל לכל משימת UX או לכל מודל.
- R226 — [The Impact of Generative AI on Critical Thinking](https://www.microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/) — חשיבה ביקורתית וביטחון בתוצרי AI; סקר דיווח עצמי של 319 עובדי ידע; קשר סטטיסטי אינו סיבתיות או הוכחת אובדן כישורים; לא נקרא מאמר מלא.
- R227 — [Generative AI enhances individual creativity but reduces the collective diversity of novel content](https://pubmed.ncbi.nlm.nih.gov/38996021/) — יצירתיות אישית לעומת שונות בין תוצרים; משימת כתיבת סיפורים קצרים, לא UX; תקציר וכיתוב איור בלבד; לא אומתו שיטות מלאות.
- R228 — [Synthetic Users: If, When, and How to Use AI-Generated Research](https://www.nngroup.com/articles/synthetic-users/) — פרופילים ותשובות מדומות מול מחקר עם אנשים; דוגמאות תלויות כלי ותקופה; אין להסיק תוקף לכל מודל; סימולציה אינה ראיית משתמשים.
- R229 — [Synthetic Users vs. Human Respondents: Same Conclusion, Less Variation](https://www.nngroup.com/articles/synthetic-users-vs-human-respondents/) — שונות בתשובות מלאכותיות לעומת אנושיות; מקרה מוגבל לשאלה, כלי וקבוצות נתונות; לא אימות מחקר משתמשים סינתטי באופן כללי.
- R230 — [Accelerating Research with AI](https://www.nngroup.com/articles/research-with-ai/) — סיוע במחקר, תיעוד וניתוח, מגבלות תצפית; תמונת מצב כלים במועד הפרסום; לא להסיק שמגבלות טכניות קבועות כיום; לא נבדקו שירותים.
- R231 — [Using AI for UX Work: Study Guide](https://www.nngroup.com/articles/ai-work-study-guide/) — אינדקס ללמידה לפי משימות מעצב; אינדקס בלבד; לא סקירת כל הפריטים והסרטונים; לא ראיה עצמאית.
- R232 — [The Core Skill of Design in the AI Era: Critique](https://www.nngroup.com/articles/ai-era-critique/) — קריטריונים להערכת תוצרי AI; עוסק בהערכת מערכות AI; העברה לביקורת מסכי UI מוצעת בלבד; לא ולידציה של שופט AI.
- R233 — [Can AI Generate Good Designs from Raw User Data?](https://www.nngroup.com/articles/raw-data-vs-synthesized-data/) — השפעת סינתזה והקשר על עיצוב נוצר; שתי משימות, שמונה תוצרים לכל שילוב נבחר; הערכה לפי scorecard של בודק אנושי, לא ביצוע משתמשים; מקור ומחקר מתודולוגי תלויים.
- R234 — [How Research Context Affects AI-Generated Interfaces: Methodology](https://www.nngroup.com/articles/context-study-methodology/) — תכנון השוואת הקשר AI, שישה תנאים ושתי משימות; מתודולוגיה נלווית לאותו מחקר; לא 96 משתמשים ולא ראיה עצמאית; ניתוח מלא טרם בוצע.
- R235 — [AI Prototyping in Real Design Contexts](https://www.nngroup.com/articles/ai-prototyping/) — הקשר מפורט, פרוטוטייפים והערכה היוריסטית; בדיקת כלים ומשימה במועד מסוים; לא דירוג מוצרים עדכני, לא בדיקת משתמשים; אין צורך בכלי קוד.
- R236 — [User Needs + Defining Success](https://pair.withgoogle.com/guidebook-v2/chapter/user-needs/) — זיהוי ערך AI, סיכוני שגיאה וחלופות; מדריך לעיצוב מוצרי AI, לא הוכחת יעילות של כל הנחיה; לא נדרש לפיילוט.
- R237 — [Errors + Graceful Failure](https://pair.withgoogle.com/guidebook-v2/chapter/errors-failing/) — שליטה, תיקון, המשך משימה כש-AI נכשל; עיצוב מוצרי AI מתקדם; לא מפרט מימוש או הוכחת נגישות.
- R238 — [Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/) — 18 הנחיות אינטראקציה ומסגרת עבודה; דף מסגרת; מאמר CHI 2019 המקורי לא נבדק במלואו; לא הוכחה לכל GenAI חדש.
- R239 — [Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) — הקשר, הנחיות ברורות, שונות בין תוצרים ומודלים; תיעוד ספק ו-API; העברה לצ'אט היא הצעה; אין צורך ב-API או בתכנות, אין הבטחת דיוק.
- R240 — [Data controls in ChatGPT](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt) — הבחנה בין אימון, שמירה, התאמה אישית וחשבונות; מדיניות משתנה; ביטול אימון אינו אישור להזנת מידע רגיש; לא נבדקו הגדרות חשבון.
- R241 — [Get started with Figma AI](https://help.figma.com/hc/en-us/articles/23870272542231-Get-started-with-Figma-AI) — מיפוי יכולות עיצוב, כתיבה, תמונות, אינטראקציות וזכאות; תיעוד ספק, לא בדיקת תוצרים; Starter מוגבל, זכאות תלויה מוצר/מושב/credits.
- R242 — [Use First Draft with Figma AI](https://help.figma.com/hc/en-us/articles/23955143044247-Use-First-Draft-with-Figma-AI) — יצירת טיוטת ממשק עריכה; לא כלול ב-Starter לפי הדף; לא נבדקו תוצרים, שימוש בספרייה, התאמת RTL או רכיבים.
- R243 — [Manage AI settings and content training for your team or organization](https://help.figma.com/hc/en-us/articles/17725942479127-Manage-AI-settings-and-content-training-for-your-team-or-organization) — הפרדת זמינות AI ואימון על תוכן; לא נבדקו/שונו הגדרות חשבון; מדיניות משתנה; אין היתר לשימוש במידע רגיש.
- R244 — [How Figma AI credits work](https://help.figma.com/hc/en-us/articles/33459875669015-How-Figma-AI-credits-work) — צריכת credits ותלות במשימה; הערכות ספק, לא מדידת שימוש או מחיר; אין צורך במנוי/credits נוספים.
- R245 — [How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works) — אוריינות בסיסית: דפדפן, שרת, בקשה ותגובה; מודל אינטרנט בסיסי; לא קורס פיתוח ולא כיסוי מלא של APIs, performance or security.

## v0.18 — RB-SYNC-01 (2026-12-09)
293 R records; 48 new, 44 provisional aliases mapped. [Review](reviews/RB-SYNC-01.md) · [alias map](alias-reconciliation.md). 97/97 initial cluster mapping; no full validation.
- R246 — [Can There Ever Be Too Many Options? A Meta-Analytic Review of Choice Overload](https://doi.org/10.1086/651235) — HF3-S01; abstract.
- R247 — [Choice overload: A conceptual review and meta-analysis](https://doi.org/10.1016/j.jcps.2014.08.002) — HF3-S02; abstract.
- R248 — [When and why defaults influence decisions: a meta-analysis of default effects](https://doi.org/10.1017/bpp.2018.43) — HF3-S03; selected_sections.
- R249 — [How Relevant is Hick's Law for HCI?](https://doi.org/10.1145/3313831.3376878) — HF3-S04; selected_pdf_sections.
- R250 — [Preventing User Errors: Slips](https://www.nngroup.com/articles/slips/) — HF3-S05; inherited_sections.
- R251 — [Preventing User Errors: Mistakes](https://www.nngroup.com/articles/user-mistakes/) — HF3-S06; inherited_sections.
- R252 — [Toward a Theory of Situation Awareness in Dynamic Systems](https://doi.org/10.1518/001872095779049543) — HF3-S07; inherited_abstract.
- R253 — [A model for types and levels of human interaction with automation](https://doi.org/10.1109/3468.844354) — HF3-S08; inherited_abstract.
- R254 — [Guidelines for human-AI interaction: eighteen best practices for human-centered AI design](https://www.microsoft.com/en-us/research/articles/guidelines-for-human-ai-interaction-eighteen-best-practices-for-human-centered-ai-design/) — HF3-S09; inherited_sections.
- R255 — [Systematic review of distributed practice and retrieval practice in health professions education](https://doi.org/10.1007/s10459-023-10274-3) — LS-S01; inherited_sections.
- R256 — [A Meta-Analysis of the Effectiveness and Boundary Conditions of Retrieval Practice, Distributed Practice, and Interleaved Practice in Authentic School Classrooms](https://doi.org/10.1007/s10648-026-10225-5) — LS-S02; inherited_sections.
- R257 — [Best Practices for Survey Research](https://aapor.org/standards-and-ethics/best-practices/) — UR2-S01; inherited_sections.
- R258 — [Evaluating Online Nonprobability Surveys](https://www.pewresearch.org/2016/05/02/evaluating-online-nonprobability-surveys/) — UR2-S02; inherited_sections.
- R259 — [Creating an experience map](https://www.gov.uk/service-manual/user-research/creating-an-experience-map) — UR2-S03; inherited_sections.
- R260 — [Jobs to Be Done Theory](https://www.christenseninstitute.org/theory/jobs-to-be-done/) — UR2-S04; inherited_sections.
- R261 — [Card Sorting vs. Tree Testing](https://www.nngroup.com/articles/card-sorting-tree-testing-differences/) — UR2-S05; inherited_sections.
- R262 — [Interpreting Tree Test Results](https://www.nngroup.com/articles/interpreting-tree-test-results/) — UR2-S06; inherited_sections.
- R263 — [Patterns of trustworthy experimentation: Pre-experiment stage](https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-pre-experiment-stage/) — UR2-S07; inherited_sections.
- R264 — [Patterns of trustworthy experimentation: During-experiment stage](https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-during-experiment-stage/) — UR2-S08; inherited_sections.
- R265 — [Patterns of trustworthy experimentation: Post-experiment stage](https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-post-experiment-stage/) — UR2-S09; inherited_sections.
- R266 — [Controlled experiments on the web: survey and practical guide](https://doi.org/10.1007/s10618-008-0114-1) — UR2-S10; inherited_abstract.
- R267 — [Terms of Service](https://mobbin.com/terms) — UR2-S11; inherited_sections.
- R268 — [Acceptable Use Policy](https://mobbin.com/acceptable-use) — UR2-S12; inherited_sections.
- R269 — [How to use the Lean UX Canvas](https://jeffgothelf.com/blog/how-to-use-the-lean-ux-canvas/) — PD1-S01; inherited_sections.
- R270 — [Organising your site](https://websitebuilder.service.justice.gov.uk/designing-your-site/site-structure/) — PD1-S02; inherited_sections.
- R271 — [User Flows](https://ixdf.org/literature/topics/user-flows) — PD1-S03; inherited_sections.
- R272 — [Parallel Prototyping Leads to Better Design Results, More Divergence, and Increased Self-Efficacy](https://doi.org/10.1145/1879831.1879836) — PD1-S04; inherited_pdf_sections.
- R273 — [What do Prototypes Prototype?](https://doi.org/10.1016/B978-044481862-1/50082-0) — PD1-S05; inherited_pdf_sections.
- R274 — [Disclosure (Show/Hide) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) — PD2-S01; inherited_sections.
- R275 — [Check answers](https://design-system.service.gov.uk/patterns/check-answers/) — PD2-S02; inherited_sections.
- R276 — [Confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/) — PD2-S04; inherited_sections.
- R277 — [Problem with the service pages](https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/) — PD2-S05; inherited_sections.
- R278 — [What is an MVP?](https://leanstartup.co/resources/articles/what-is-an-mvp/) — PD2-S06; inherited_sections.
- R279 — [RICE: Simple prioritization for product managers](https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers) — PD2-S07; inherited_sections.
- R280 — [Measuring the User Experience on a Large Scale: User-Centered Metrics for Web Applications](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/) — PD2-S08; inherited_abstract.
- R281 — [Iterate and improve frequently](https://www.gov.uk/service-manual/service-standard/point-8-iterate-and-improve-frequently) — PD2-S09; inherited_sections.
- R282 — [Have a multidisciplinary team](https://www.gov.uk/service-manual/service-standard/point-6-have-a-multidisciplinary-team) — PD2-S10; inherited_sections.
- R283 — [What each role does in a service team](https://www.gov.uk/service-manual/the-team/what-each-role-does-in-service-team) — PD2-S10; inherited_sections.
- R284 — [Designer role standard](https://design.homeoffice.gov.uk/design-and-content/professional-standards/designer-role-standard) — PD2-S10; inherited_sections.
- R285 — [Optimize design files for developer handoff](https://help.figma.com/hc/en-us/articles/360040521453-Optimize-design-files-for-developer-handoff) — PD2-S11; inherited_sections.
- R286 — [Service blueprinting](https://www2.local.gov.uk/our-support/transformation/transformation-capability-framework/design-blueprinting) — PD2-S12; inherited_sections.
- R287 — [Building a service blueprint](https://design-histories.education.gov.uk/communicating-funding-beta/building-a-service-blueprint) — PD2-S12; inherited_sections.
- R288 — [Make It Big! The Effect of Font Size and Line Spacing on Online Readability](https://doi.org/10.1145/2858036.2858204) — UI1-S01; inherited_pdf_sections.
- R289 — [Understanding SC 2.5.8: Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) — UI1-S02; inherited_sections.
- R290 — [Understanding SC 1.4.10: Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) — UI1-S03; inherited_sections.
- R291 — [Media queries](https://web.dev/learn/design/media-queries/) — UI1-S04; inherited_sections.
- R292 — [Fitts' Law as a Research and Design Tool in Human-Computer Interaction](https://www.yorku.ca/mack/hci1992.html) — new HF-08 reference; selected_sections.
- R293 — [The information capacity of the human motor system in controlling the amplitude of movement](https://doi.org/10.1037/h0055392) — new HF-08 reference; metadata_only.
