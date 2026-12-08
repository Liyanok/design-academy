# Eval Case — [scenario]
- Eval ID: EV-[skill]-[NN]
- Skill / version / KB snapshot / source registry version: [values]
- Model / environment / tool access / settings / date: [values or unknown]
- Scenario type: normal / edge / missing_context / RTL / adversarial / regression
## Input
[בקשה מדויקת, קבצים, הקשר, ללא מידע פנימי; קלט זהה להשוואת baseline]
## Expected behavior & rubric
| Criterion | Observable success | Critical? | Weight (optional) |
|---|---|---|---|
| [criterion] | [specific behavior] | yes/no | [value] |
## Procedure
[אותו קלט, מודל והקשר ככל האפשר עם/בלי Skill; תיעוד הבדלים בלתי נמנעים; לפחות שני ניסיונות אם בוחנים שונות; בדיקה עיוורת אם אפשר; אם אין יכולת להריץ בפועל לסמן not_run]
## Results
| Run ID | Configuration | Output path | Criterion scores | Critical failures |
|---|---|---|---|---|
Rubric: 0=missing/incorrect; 1=partial; 2=meets; N/A עם נימוק. Critical fail if applicable critical criterion <2 or untested. מוצע לשאר הקריטריונים >=80% מהנקודות האפשריות, רק אם הוגדר מראש; אינו מדד מדעי.
## Human review & decision
[reviewer, disagreement, result pass/fail/not_run, changes, regression tests; no claims of statistical significance from small samples]


