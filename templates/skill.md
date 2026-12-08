# תבנית בלבד — לא Skill פעיל
יש להסיר שורה זו ואת ההקדמה בעת יצירת SKILL.md אמיתי. שם התיקייה תואם name; 1–64 תווים, lowercase ASCII letters/numbers/hyphens, ללא מקפים רצופים או בקצוות. description עד 1024 תווים, כולל מה ומתי. Metadata הוא מיפוי מחרוזות. אין להוסיף license לפני החלטה; compatibility רק אם נדרש. אין להתיר כלים אוטומטית.

```yaml
---
name: skill-name
description: Describe the task and when to use this skill.
metadata:
  version: "0.1"
  project: "Design Academy"
---
```
העתק את תוכן בלוק ה-YAML (ללא הגדרות גדר הקוד) לתחילת SKILL.md ואז את הסעיפים הבאים. החלף placeholders.

## Purpose & triggers
[מטרה, מתי להפעיל, מתי לא, מיומנויות סמוכות, דוגמאות לקלט]
## Triage & inputs
[סוג משימה, עומק, קלט מחייב, assumptions, מצב ללא גישה לידע]
## Project context & evidence
[הפניות ישירות ל-AGENTS.md, החלטות, KB מאושר ורשומות CL; אין לשכפל ידע; נתיבי קבצים יחסיים; לטעון רק רלוונטי]
## Method
[שלבים, נקודות החלטה, חלופות, חריגים; reuse/compose/extend/invent ורק placeholder זמני אם מתאים; נגישות גוברת על דפוס קיים]
## Tools & fallback
[כלים, הרשאות, גישה, חלופה חינמית, מצב ללא Figma/Mobbin, לא להבטיח פעולה שלא בוצעה]
## Output contract
[מבנה תוצר, שפה, פורמט, מה ידווח ומה לא]
## Quality gates & validation
[בדיקות מדידות, ראיות, נגישות, תלויות, Evals, ביקורת אנושית כשנדרשת]
## Limitations & examples
[דוגמה חיובית, שלילית/edge case, מה לא ניתן להסיק, מתי לעצור או להסלים]

שמור את קובץ ההוראות קצר וממוקד; ידע מפורט בתיקיות references/ או במאגר משותף. בעת ייצוא מחוץ לריפו, לארוז תלויות או להתאים נתיבים. לבדוק מול https://agentskills.io/specification ובסביבת ההרצה בפועל; תמיכה בטעינה אוטומטית אינה מובטחת.


