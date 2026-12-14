# Design Academy — Source Registry
DA-005 | v0.20 | 2026-12-14 | current derived index, not claim approval

מקור אמת: [registry.yaml](registry.yaml). תצוגה זו משקפת את תמונת המצב בעת ה-commit. כל פרטי עומק סקירה, רישיונות, שימושי AI, גישה והגבלות נמצאים ברשומת המקור הקנונית. [היסטוריית תצוגה לפני QA](https://github.com/Liyanok/design-academy/blob/526da83f401cce470ff9fba74c55d55bae79bb04/sources/registry.md) · [מיפוי מזהים זמניים](alias-reconciliation.md) · [דוח QA](reviews/RB-QA-01.md).

## סטטוס
- 301 רשומות, 97/97 אשכולות וחתכים עם שיוך ראשוני; לא כיסוי מלא ברמת תת-נושא.
- 294 screened (כולל סקירת סעיפים/תקצירים), 7 full_text_reviewed. קריאה אינה אישור.
- 90 draft, 211 in_review, 0 approved. אין אישור אוטומטי להפצה, תרגום או מאגר AI.
- 53 רשומות עם license: not_checked; גם בשאר הרשומות יש לבדוק זכויות לפי שימוש. תאריך review_due הוא מועד תחזוקה מתוכנן, לא בדיקה שבוצעה.
- P0: יסודות ותשתית; P1: לפני שימוש בנושא; P2: משלים. Unknown/not_assessed הוא פער, לא ערך מאומת.
- מקורות באנגלית נבחרים לפי איכות; חומרי הלימוד בעברית עם מינוח באנגלית. Figma בתשלום זמין במסגרת מושב קיים שאושר ללומד; מסלול Starter חלופה, לא מגבלה להכשרה הנוכחית. אין רכישות חדשות ללא אישור.

## מקורות לפי מזהה
| ID | מקור | גוף/מחבר | עדיפות | אשכולות | סקירה | אישור | שפה | בדיקה הבאה |
|---|---|---|---|---|---|---|---|---|
| R001 | [HCI CS Core](https://csed.acm.org/hci-cs-core/) | ACM/IEEE-CS/AAAI CS2023 | P0 | HF-01, HF-02, UR-01, UR-09, X-01, X-03, LS-02 | full_text_reviewed | in_review | en | 2027-06-08 |
| R002 | [Digital user experience (UX) professional](https://occupational-maps.skillsengland.education.gov.uk/maps/occupation/OCC0470) | Skills England | P0 | LS-02, HF-01, PD-12, X-02 | screened | draft | unknown_not_checked | 2027-06-09 |
| R003 | [The Definition of User Experience (UX)](https://www.nngroup.com/articles/definition-user-experience/) | Nielsen Norman Group | P0 | HF-01 | full_text_reviewed | in_review | en | 2027-06-08 |
| R004 | [10 Usability Heuristics for User Interface Design](https://www.nngroup.com/articles/ten-usability-heuristics/) | Jakob Nielsen / NN/g | P0 | HF-07, HF-04, HF-09, PD-09 | screened | in_review | en | 2027-06-08 |
| R005 | [Mental Models and User Experience Design](https://www.nngroup.com/articles/mental-models/) | NN/g | P1 | HF-05 | screened | draft | unknown_not_checked | 2027-06-09 |
| R006 | [When to Use Which User-Experience Research Methods](https://www.nngroup.com/articles/which-ux-research-methods/) | NN/g | P0 | UR-01, UR-04, UR-05, UR-08, UR-11 | screened | draft | unknown_not_checked | 2027-06-09 |
| R007 | [Plan a round of user research](https://www.gov.uk/service-manual/user-research/plan-round-of-user-research) | GOV.UK Service Manual | P0 | UR-01, UR-03 | screened | draft | unknown_not_checked | 2027-06-09 |
| R008 | [Using in-depth interviews](https://www.gov.uk/service-manual/user-research/using-in-depth-interviews) | GOV.UK Service Manual | P1 | UR-04 | screened | draft | unknown_not_checked | 2027-06-09 |
| R009 | [Getting informed consent for user research](https://www.gov.uk/service-manual/user-research/getting-users-consent-for-research) | GOV.UK Service Manual | P1 | UR-03, X-01 | screened | draft | unknown_not_checked | 2027-06-09 |
| R010 | [Using moderated usability testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing) | GOV.UK Service Manual | P1 | UR-09, PD-07 | screened | draft | unknown_not_checked | 2027-06-09 |
| R011 | [Heuristic Evaluations: How to Conduct](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/) | NN/g | P1 | UR-10, UI-12 | screened | draft | unknown_not_checked | 2027-06-09 |
| R012 | [Framework for Innovation](https://www.designcouncil.org.uk/resources/framework-for-innovation) | Design Council | P0 | HF-02, PD-01, PD-02, PD-06 | screened | in_review | en | 2027-06-08 |
| R013 | [User Journeys vs. User Flows](https://www.nngroup.com/articles/user-journeys-vs-user-flows/) | NN/g | P1 | UR-07, PD-05, PD-13 | screened | draft | unknown_not_checked | 2027-06-09 |
| R014 | [How to set performance metrics for your service](https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service) | GOV.UK Service Manual | P1 | PD-01, PD-11, CX-08 | screened | draft | unknown_not_checked | 2027-06-09 |
| R015 | [5 Principles of Visual Design in UX](https://www.nngroup.com/articles/principles-visual-design/) | NN/g | P1 | HF-03, UI-01, UI-03, UI-04 | screened | draft | unknown_not_checked | 2027-06-09 |
| R016 | [8 Design Guidelines for Complex Applications](https://www.nngroup.com/articles/complex-application-design/) | NN/g | P1 | CX-01, CX-10, CX-12, PD-08 | screened | draft | unknown_not_checked | 2027-06-09 |
| R017 | [Application Complexity: A 5-Layer Framework](https://www.nngroup.com/articles/complex-application-design-framework/) | NN/g | P1 | CX-01, CX-12, HF-10 | screened | draft | unknown_not_checked | 2027-06-09 |
| R018 | [Data table – Guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines) | IBM Carbon Design System | P1 | CX-03, CX-06, UI-07 | screened | draft | unknown_not_checked | 2027-03-09 |
| R019 | [Data visualization – Overview](https://www.carbondesignsystem.com/building-blocks/data-visualization/overview) | IBM Carbon Design System | P1 | CX-08 | screened | draft | unknown_not_checked | 2027-03-09 |
| R020 | [Table](https://ant.design/components/table/) | Ant Design | P1 | CX-03, CX-04, CX-06, UI-07 | screened | draft | unknown_not_checked | 2027-03-09 |
| R021 | [Form](https://ant.design/components/form/) | Ant Design | P1 | CX-05, CW-03, UI-08 | screened | draft | unknown_not_checked | 2027-03-09 |
| R022 | [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/2024/REC-WCAG22-20241212/) | W3C | P0 | AX-01, AX-02, AX-03, AX-04, AX-05, AX-06, AX-07, AX-11 | screened | draft | unknown_not_checked | 2027-03-09 |
| R023 | [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/) | W3C WAI | P1 | AX-04, AX-05, AX-11, UI-08 | screened | draft | unknown_not_checked | 2027-03-09 |
| R024 | [Evaluating Web Accessibility Overview](https://www.w3.org/WAI/test-evaluate/) | W3C WAI | P1 | AX-10 | screened | draft | unknown_not_checked | 2027-06-09 |
| R025 | [Structural markup and right-to-left text in HTML](https://www.w3.org/International/questions/qa-html-dir) | W3C Internationalization | P1 | AX-08, UI-06 | screened | draft | unknown_not_checked | 2027-03-09 |
| R026 | [Inline markup and bidirectional text in HTML](https://www.w3.org/International/articles/inline-bidi-markup/) | W3C Internationalization | P1 | AX-08, CW-07 | screened | draft | unknown_not_checked | 2027-03-09 |
| R027 | [המדריך לאפיון השפה הממשלתית](https://harhayeda.gov.il/guides-digital-transformation/language-characterization-guide/) | מערך הדיגיטל הלאומי | P1 | CW-01, CW-06, CW-07 | screened | draft | unknown_not_checked | 2027-06-09 |
| R028 | [איך לכתוב שירות דיגיטלי ציבורי](https://campus.gov.il/course/digitalil-gov-digitalil-microcopyforgovil-he/) | Campus IL / מערך הדיגיטל | P2 | CW-01, CW-03, CW-04, CW-07 | screened | draft | unknown_not_checked | 2027-06-09 |
| R029 | [Use clear language](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/tone-of-voice/clear-language/) | GOV.UK | P1 | CW-01, CW-02, CW-06 | screened | draft | unknown_not_checked | 2027-06-09 |
| R030 | [Error message](https://design-system.service.gov.uk/components/error-message/) | GOV.UK Design System | P1 | CW-03, CW-04, PD-09 | screened | draft | unknown_not_checked | 2027-03-09 |
| R031 | [Learning Principles](https://www.cmu.edu/teaching/principles/learning.html) | CMU Eberly Center | P0 | LS-01, LS-04, LS-05, LS-08, LS-09 | full_text_reviewed | draft | unknown_not_checked | 2027-06-09 |
| R032 | [Learning Objectives](https://www.cmu.edu/teaching/designteach/syllabus/newcourse/learningobjectives.html) | CMU Eberly Center | P0 | LS-02, LS-03 | full_text_reviewed | draft | unknown_not_checked | 2027-06-09 |
| R033 | [Align Assessments, Objectives, Instructional Strategies](https://www.cmu.edu/teaching/assessment/basics/alignment.html) | CMU Eberly Center | P0 | LS-03, LS-07 | full_text_reviewed | draft | unknown_not_checked | 2027-06-09 |
| R034 | [Creating and Using Rubrics](https://www.cmu.edu/teaching/assessment/assesslearning/rubrics.html) | CMU Eberly Center | P0 | LS-07, LS-08 | screened | draft | unknown_not_checked | 2027-06-09 |
| R035 | [Teaching the science of learning](https://doi.org/10.1186/s41235-017-0087-y) | Weinstein, Madan & Sumeracki (2018) | P0 | LS-05, LS-06, LS-09 | screened | draft | unknown_not_checked | 2027-06-09 |
| R036 | [A Meta-Analysis of Ten Learning Techniques](https://doi.org/10.3389/feduc.2021.581216) | Donoghue & Hattie (2021) | P0 | LS-06, LS-09 | screened | draft | unknown_not_checked | 2027-06-09 |
| R037 | [Organizing Instruction and Study to Improve Student Learning](https://ies.ed.gov/ncee/WWC/PracticeGuide/1) | Institute of Education Sciences / WWC | P0 | LS-04, LS-05, LS-06 | screened | draft | unknown_not_checked | 2027-06-09 |
| R038 | [Universal Design for Learning Guidelines](https://udlguidelines.cast.org/) | CAST | P1 | LS-10, AX-01 | screened | draft | unknown_not_checked | 2027-06-09 |
| R039 | [Guide to auto layout in Figma](https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma) | Figma Learn | P1 | UI-04, UI-06, UI-11 | screened | draft | unknown_not_checked | 2027-03-09 |
| R040 | [Card Sorting: Uncover Users’ Mental Models](https://www.nngroup.com/articles/card-sorting-definition/) | NN/g | P1 | UR-08, PD-04 | screened | draft | unknown_not_checked | 2027-06-09 |
| R041 | [Managing user research data and participant privacy](https://www.gov.uk/service-manual/user-research/managing-user-research-data-participant-privacy) | GOV.UK Service Manual | P1 | UR-03, X-01 | screened | draft | unknown_not_checked | 2027-06-09 |
| R042 | [Qualitative User-Research Methods: An Overview](https://www.nngroup.com/articles/qual-research-methods/) | NN/g | P1 | UR-04, UR-06 | screened | draft | unknown_not_checked | 2027-06-09 |
| R043 | [Quantitative User-Research Methodologies: An Overview](https://www.nngroup.com/articles/quantitative-user-research-methods/) | NN/g | P1 | UR-05, UR-11 | screened | draft | unknown_not_checked | 2027-06-09 |
| R044 | [Patterns](https://design-system.service.gov.uk/patterns/) | GOV.UK Design System | P1 | PD-08, CW-03, CX-05 | screened | draft | unknown_not_checked | 2027-03-09 |
| R045 | [Understand users and their needs](https://www.gov.uk/service-manual/service-standard/point-1-understand-user-needs) | GOV.UK Service Manual | P0 | HF-02, PD-01, UR-01 | full_text_reviewed | in_review | en | 2027-06-08 |
| R046 | [Design Your Course](https://www.cmu.edu/teaching/designteach/design/index.html) | CMU Eberly Center | P0 | LS-01, LS-02, LS-03 | screened | draft | unknown_not_checked | 2027-06-09 |
| R047 | [Using performance data to improve your service](https://www.gov.uk/service-manual/measuring-success/using-data-to-improve-your-service-an-introduction) | GOV.UK Service Manual | P1 | PD-11 | screened | draft | unknown_not_checked | 2027-06-09 |
| R048 | [Signifiers, not affordances](https://jnd.org/signifiers-not-affordances/) | Don Norman | P1 | HF-06 | screened | draft | unknown_not_checked | 2027-06-09 |
| R049 | [UX Research Cheat Sheet](https://www.nngroup.com/articles/ux-research-cheat-sheet/) | NN/g | P0 | UR-02, UR-01 | screened | draft | unknown_not_checked | 2027-06-09 |
| R050 | [Writing user stories](https://www.gov.uk/service-manual/agile-delivery/writing-user-stories) | GOV.UK Service Manual | P1 | PD-03, PD-12, X-02 | screened | draft | unknown_not_checked | 2027-06-09 |
| R051 | [Deciding on priorities](https://www.gov.uk/service-manual/agile-delivery/deciding-on-priorities) | GOV.UK Service Manual | P1 | PD-10 | screened | draft | unknown_not_checked | 2027-06-09 |
| R052 | [Design Systems 101](https://www.nngroup.com/articles/design-systems-101/) | NN/g | P1 | UI-09, UI-10, UI-13 | screened | draft | unknown_not_checked | 2027-06-09 |
| R053 | [Icons](https://ant.design/docs/spec/icon/) | Ant Design | P1 | UI-05 | screened | draft | unknown_not_checked | 2027-03-09 |
| R054 | [Guidance for generative AI in education and research](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research?hub=800) | UNESCO | P2 | LS-12, X-03 | screened | draft | unknown_not_checked | 2027-01-09 |
| R055 | [Evaluating Sources](https://uscupstate.libguides.com/c.php?g=667010&p=10073172) | University of South Carolina Upstate Library | P0 | X-05, UR-02, X-06 | screened | draft | unknown_not_checked | 2027-06-09 |
| R056 | [Cognitive Architecture and Instructional Design: 20 Years Later](https://doi.org/10.1007/s10648-019-09465-5) | Sweller, van Merriënboer & Paas (2019) | P0 | LS-04, LS-05 | screened | draft | unknown_not_checked | 2027-06-09 |
| R057 | [Cognitive-Load Theory: Methods to Manage Working Memory Load in the Learning of Complex Tasks](https://doi.org/10.1177/0963721420922183) | Paas & van Merriënboer (2020) | P0 | LS-04, LS-05 | screened | draft | unknown_not_checked | 2027-06-09 |
| R058 | [Improving Students’ Learning With Effective Learning Techniques](https://doi.org/10.1177/1529100612453266) | Dunlosky et al. (2013) | P0 | LS-06, LS-09 | screened | draft | unknown_not_checked | 2027-06-09 |
| R059 | [Test-Enhanced Learning](https://doi.org/10.1111/j.1467-9280.2006.01693.x) | Roediger & Karpicke (2006) | P0 | LS-06 | screened | draft | unknown_not_checked | 2027-06-09 |
| R060 | [Spacing Effects in Learning](https://doi.org/10.1111/j.1467-9280.2008.02209.x) | Cepeda et al. (2008) | P0 | LS-06 | screened | draft | unknown_not_checked | 2027-06-09 |
| R061 | [Transfer of test-enhanced learning](https://pubmed.ncbi.nlm.nih.gov/29733621/) | Pan & Rickard (2018) | P0 | LS-06 | screened | draft | unknown_not_checked | 2027-06-09 |
| R062 | [Retrieval Practice Consistently Benefits Student Learning](https://doi.org/10.1007/s10648-021-09595-9) | Agarwal, Nunes & Blunt (2021) | P0 | LS-06 | screened | draft | unknown_not_checked | 2027-06-09 |
| R063 | [When Problem Solving Followed by Instruction Works: Evidence for Productive Failure](https://doi.org/10.3102/00346543211019105) | Sinha & Kapur (2021) | P0 | LS-05 | screened | draft | unknown_not_checked | 2027-01-09 |
| R064 | [Transfer of Training: A Meta-Analytic Review](https://doi.org/10.1177/0149206309352880) | Blume et al. (2010) | P0 | LS-06, LS-11 | screened | draft | unknown_not_checked | 2027-01-09 |
| R065 | [Similarity matters: A meta-analysis of interleaved learning and its moderators](https://pubmed.ncbi.nlm.nih.gov/31556629/) | Brunmair & Richter (2019) | P0 | LS-06 | screened | draft | unknown_not_checked | 2027-06-09 |
| R066 | [Distributed practice in verbal recall tasks: A review and quantitative synthesis](https://doi.org/10.1037/0033-2909.132.3.354) | Cepeda et al. (2006) | P0 | LS-06 | screened | draft | unknown_not_checked | 2027-06-09 |
| R067 | [Formative vs Summative Assessment](https://www.cmu.edu/teaching/assessment/basics/formative-summative.html) | CMU Eberly Center | P0 | LS-07 | screened | draft | unknown_not_checked | 2027-06-09 |
| R068 | [The Power of Feedback Revisited](https://doi.org/10.3389/fpsyg.2019.03087) | Wisniewski, Zierer & Hattie (2020) | P0 | LS-08 | screened | draft | unknown_not_checked | 2027-06-09 |
| R069 | [Effects of Rubrics on Academic Performance, Self-Regulated Learning, and Self-Efficacy](https://doi.org/10.1007/s10648-023-09823-4) | Panadero, Jonsson, Pinedo & Fernández-Castilla (2023) | P0 | LS-07, LS-08, LS-09 | screened | draft | unknown_not_checked | 2027-06-09 |
| R070 | [Focus on Formative Feedback](https://doi.org/10.3102/0034654307313795) | Shute (2008) | P0 | LS-08 | screened | draft | unknown_not_checked | 2027-06-09 |
| R071 | [A Critical Review of Research on Student Self-Assessment](https://doi.org/10.3389/feduc.2019.00087) | Andrade (2019) | P0 | LS-08, LS-09 | screened | draft | unknown_not_checked | 2027-06-09 |
| R072 | [Designing for authentic assessment: a scoping review](https://doi.org/10.1007/s10734-025-01588-9) | Zhan, Boud & Du (2025) | P0 | LS-07 | screened | draft | unknown_not_checked | 2027-06-09 |
| R073 | [Assessing 21st Century Skills: Measurement Considerations](https://www.ncbi.nlm.nih.gov/books/NBK84220/) | National Research Council (2011) | P0 | LS-07 | screened | draft | unknown_not_checked | 2027-06-09 |
| R074 | [The use of scoring rubrics: Reliability, validity and educational consequences](https://doi.org/10.1016/j.edurev.2007.05.002) | Jonsson & Svingby (2007) | P0 | LS-07, LS-08 | screened | draft | unknown_not_checked | 2027-06-09 |
| R075 | [Introduction to Human-Computer Interaction — Chapter 33: Design processes](https://doi.org/10.1093/oso/9780192864543.003.0033) | Kasper Hornbæk, Per Ola Kristensson, Antti Oulasvirta (2025) | P0 | HF-02, PD-02 | screened | in_review | en | 2027-06-08 |
| R076 | [Introduction to Human-Computer Interaction — Chapter 1](https://academic.oup.com/book/60808/chapter/528998676) | Hornbæk, Kristensson, Oulasvirta (2025) | P0 | HF-01 | screened | in_review | en | 2027-06-08 |
| R077 | [ISO 9241-11:2018 — Usability: Definitions and concepts](https://www.iso.org/standard/63500.html) | ISO | P1 | HF-07 | screened | in_review | en | 2027-06-08 |
| R078 | [ISO 9241-210:2019 — Human-centred design for interactive systems](https://www.iso.org/standard/77520.html) | ISO | P1 | HF-02 | screened | in_review | en | 2027-06-08 |
| R079 | [Heuristic evaluation of user interfaces](https://doi.org/10.1145/97243.97281) | Jakob Nielsen, Rolf Molich (1990) | P1 | HF-07, UR-10 | screened | in_review | en | 2027-06-08 |
| R080 | [The Evaluator Effect: A Chilling Fact About Usability Evaluation Methods](https://www.tandfonline.com/doi/abs/10.1207/S15327590IJHC1304_05) | Morten Hertzum, Niels Ebbe Jacobsen (2001) | P1 | HF-07, UR-10, UR-09 | screened | in_review | en | 2027-06-08 |
| R081 | [UX – אפיון ועיצוב חווית משתמש](https://campus.gov.il/course/digitaltech-gov-ux-he/) | Campus IL / מערך הדיגיטל הלאומי | P1 | HF-01, HF-02, PD-02 | screened | in_review | he | 2027-06-08 |
| R082 | [UI – עיצוב ממשק משתמש](https://campus.gov.il/course/digitaltech-gov-ui-he/) | Campus IL / מערך הדיגיטל הלאומי | P1 | HF-01, UI-01 | screened | in_review | he | 2027-06-08 |
| R083 | [Performance-Based Prior Knowledge Assessments](https://www.cmu.edu/teaching/assessment/priorknowledge/performancebased.html) | CMU Eberly Center | P0 | LS-01 | full_text_reviewed | draft | unknown_not_checked | 2027-06-09 |
| R084 | [Prior Knowledge Self-Assessments](https://www.cmu.edu/teaching/assessment/priorknowledge/selfassessments.html) | CMU Eberly Center | P0 | LS-01, LS-09 | screened | draft | unknown_not_checked | 2027-06-09 |
| R085 | [Domain-specific prior knowledge and learning: A meta-analysis](https://doi.org/10.1080/00461520.2021.1939700) | Simonsmeier et al. (2021 online) | P0 | LS-01, LS-04 | screened | draft | unknown_not_checked | 2027-01-09 |
| R086 | [Toward an understanding of when prior knowledge helps or hinders learning](https://www.nature.com/articles/s41539-021-00103-w) | Brod (2021) | P0 | LS-01, LS-04 | screened | draft | unknown_not_checked | 2027-06-09 |
| R087 | [What is an occupational standard?](https://occupational-maps.skillsengland.education.gov.uk/what-is-an-occupational-standard/) | Skills England | P0 | LS-02 | screened | draft | unknown_not_checked | 2027-06-09 |
| R088 | [A Review of Self-regulated Learning: Six Models and Four Directions for Research](https://doi.org/10.3389/fpsyg.2017.00422) | Panadero (2017) | P0 | LS-09 | screened | draft | unknown_not_checked | 2027-06-09 |
| R089 | [Supporting Self-Regulated Learning in Distance Learning Contexts at Higher Education Level](https://doi.org/10.3389/fpsyg.2021.792422) | Edisherashvili et al. (2022) | P0 | LS-09, LS-10 | screened | draft | unknown_not_checked | 2027-06-09 |
| R090 | [Self-regulated learning training programs enhance university students’ academic performance, self-regulated learning strategies, and motivation](https://doi.org/10.1016/j.cedpsych.2021.101976) | Theobald (2021) | P0 | LS-09 | screened | draft | unknown_not_checked | 2027-01-09 |
| R091 | [Learning Styles: Concepts and Evidence](https://pubmed.ncbi.nlm.nih.gov/26162104/) | Pashler et al. (2008) | P0 | LS-01, LS-10 | screened | draft | unknown_not_checked | 2027-06-09 |
| R092 | [Unraveling Challenges with the Implementation of Universal Design for Learning](https://doi.org/10.1007/s10648-024-09860-7) | Zhang et al. (2024) | P0 | LS-10 | screened | draft | unknown_not_checked | 2027-06-09 |
| R093 | [Multimedia learning principles in different learning environments: a systematic review](https://doi.org/10.1186/s40561-022-00200-2) | Çeken & Taşkın (2022) | P0 | LS-04, LS-10 | screened | draft | unknown_not_checked | 2027-06-09 |
| R094 | [Improving instructional video design: A systematic review](https://doi.org/10.14742/ajet.7296) | Fyfield, Henderson & Phillips (2022) | P0 | LS-10 | screened | draft | unknown_not_checked | 2027-06-09 |
| R095 | [Multimedia Design for Learning: An Overview of Reviews With Meta-Meta-Analysis](https://doi.org/10.3102/00346543211052329) | Noetel et al. (2022) | P0 | LS-10 | screened | draft | unknown_not_checked | 2027-06-09 |
| R096 | [Evaluate Training: Measuring Effectiveness](https://www.cdc.gov/training-development/php/about/evaluate-training-measuring-effectiveness.html) | CDC (2024) | P0 | LS-11 | screened | draft | unknown_not_checked | 2027-01-09 |
| R097 | [Generative AI without guardrails can harm learning: Evidence from high school mathematics](https://doi.org/10.1073/pnas.2422633122) | Bastani et al. (2025) | P0 | LS-12 | screened | draft | unknown_not_checked | 2027-01-09 |
| R098 | [AI tutoring outperforms in-class active learning](https://doi.org/10.1038/s41598-025-97652-6) | Kestin et al. (2025) | P0 | LS-12 | screened | draft | unknown_not_checked | 2027-01-09 |
| R099 | [Generative AI in computing education: A systematic review and a framework for responsible integration](https://doi.org/10.1016/j.caeai.2026.100677) | Kumar, Wongsirichot & Nanthaamornphong (2026; citation metadata observed) | P0 | LS-12 | screened | draft | unknown_not_checked | 2027-01-09 |
| R100 | [Can large language models reproduce higher education grade bands?](https://doi.org/10.1080/02602938.2026.2734796) | Assessment & Evaluation in Higher Education (2026) — author metadata to verify | P0 | LS-08, LS-12 | screened | draft | unknown_not_checked | 2027-06-09 |
| R101 | [Typography — Style strategies](https://www.carbondesignsystem.com/building-blocks/foundations/typography/style-strategies) | IBM Carbon | P1 | UI-02, UI-01 | screened | in_review | en | 2027-03-08 |
| R102 | [Spacing — Overview](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview) | IBM Carbon | P1 | UI-04, UI-12 | screened | in_review | en | 2027-03-08 |
| R103 | [Spacing](https://design-system.service.gov.uk/styles/spacing/) | GOV.UK Design System | P1 | UI-04, UI-06 | screened | in_review | en | 2027-03-08 |
| R104 | [Color — Overview](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview) | IBM Carbon | P1 | UI-03, UI-09 | screened | in_review | en | 2027-03-08 |
| R105 | [Icons — Guidelines](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines) | IBM Carbon | P1 | UI-05, UI-12 | screened | in_review | en | 2027-03-08 |
| R106 | [Icon Usability: When and How to Evaluate Digital Icons](https://www.nngroup.com/articles/how-to-test-digital-icons/) | Nielsen Norman Group | P1 | UI-05, UI-12 | screened | in_review | en | 2027-06-08 |
| R107 | [Testing Visual Design: A Comprehensive Guide](https://www.nngroup.com/articles/testing-visual-design/) | Nielsen Norman Group | P1 | UI-12, UR-09 | screened | in_review | en | 2027-06-08 |
| R108 | [Hebrew Layout Requirements](https://www.w3.org/International/hlreq/) | W3C Hebrew Layout Task Force | P1 | UI-02, AX-08 | screened | in_review | en | 2027-03-08 |
| R109 | [A century of Gestalt psychology in visual perception: I. Perceptual grouping and figure-ground organization](https://pubmed.ncbi.nlm.nih.gov/22845751/) | Wagemans et al. (2012) | P1 | HF-03, UI-01 | screened | in_review | en | 2027-06-08 |
| R110 | [The influence of clutter on real-world scene search: evidence from search efficiency and eye movements](https://pubmed.ncbi.nlm.nih.gov/19271902/) | Henderson et al. (2009) | P1 | HF-03, UI-01, UI-04 | screened | in_review | en | 2027-06-08 |
| R111 | [Understanding SC 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) | W3C WAI | P1 | UI-03, UI-02, AX-03 | screened | in_review | en | 2027-03-08 |
| R112 | [Understanding SC 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) | W3C WAI | P1 | UI-03, UI-05, AX-03 | screened | in_review | en | 2027-03-08 |
| R113 | [Understanding SC 1.4.12 Text Spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) | W3C WAI | P1 | UI-02, UI-04, AX-03 | screened | in_review | en | 2027-03-08 |
| R114 | [About 4C/ID](https://sites.google.com/view/4cid/about-4cid) | 4C/ID project / van Merriënboer | P0 | LS-03, LS-05 | screened | draft | unknown_not_checked | 2027-06-09 |
| R115 | [Implementing the four-component instructional design model in professional development programs: a systematic review with a focus on teachers](https://doi.org/10.3389/feduc.2025.1631375) | Neck, Leuders & Reinhold (2025) | P0 | LS-03, LS-05, LS-11 | screened | draft | unknown_not_checked | 2027-06-09 |
| R116 | [The Four-Component Instructional Design (4C/ID) Model in Higher Education: A Systematic Literature Review](https://doi.org/10.53761/dcf7nr70) | Qi, Ji, Zhang & Jamalsafri (2026) | P0 | LS-03, LS-05, LS-11 | screened | draft | unknown_not_checked | 2027-06-09 |
| R117 | [UX Strategies for Complex-Application Design](https://www.nngroup.com/articles/strategies-complex-application-design/) | Kate Kaplan / NN/g | P1 | CX-01, CX-10, CX-12 | screened | in_review | en | 2027-06-08 |
| R118 | [Table — Design guidelines](https://www.patternfly.org/components/table/design-guidelines/) | PatternFly | P1 | CX-03, CX-06, CX-10 | screened | in_review | en | 2027-03-08 |
| R119 | [Filters — Design guidelines](https://www.patternfly.org/patterns/filters/design-guidelines/) | PatternFly | P1 | CX-04 | screened | in_review | en | 2027-03-08 |
| R120 | [Bulk selection](https://www.patternfly.org/patterns/bulk-selection/) | PatternFly | P1 | CX-06, CX-03 | screened | in_review | en | 2027-03-08 |
| R121 | [Draft Handling (v1.139)](https://www.sap.com/design-system/fiori-design-web/v1-139/foundations/best-practices/global-patterns/object-handling/draft-handling) | SAP Fiori Design Web | P1 | CX-05, CX-06, CX-09, CX-11 | screened | in_review | en | 2027-03-08 |
| R122 | [What is an Entity Relationship Diagram?](https://www.ibm.com/think/topics/entity-relationship-diagram) | IBM Think | P1 | CX-02 | screened | in_review | en | 2027-06-08 |
| R123 | [Role-based access control (RBAC) — Glossary](https://csrc.nist.gov/glossary/term/role_based_access_control) | NIST CSRC | P1 | CX-07 | screened | in_review | en | 2027-06-08 |
| R124 | [Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) | OWASP | P1 | CX-07 | screened | in_review | en | 2027-03-08 |
| R125 | [Complete multiple tasks](https://design-system.service.gov.uk/patterns/complete-multiple-tasks/) | GOV.UK Design System | P1 | CX-05, CX-09 | screened | in_review | en | 2027-03-08 |
| R126 | [Error summary](https://design-system.service.gov.uk/components/error-summary/) | GOV.UK Design System | P1 | CX-05 | screened | in_review | en | 2027-03-08 |
| R127 | [States and transitions in Stately’s editor](https://stately.ai/docs/editor-states-and-transitions) | Stately | P1 | CX-09 | screened | in_review | en | 2027-03-08 |
| R128 | [Manage concurrency in Blob Storage](https://learn.microsoft.com/en-us/azure/storage/blobs/concurrency-manage) | Microsoft Learn | P1 | CX-11 | screened | in_review | en | 2027-03-08 |
| R129 | [Choosing a chart type](https://service-manual.ons.gov.uk/data-visualisation/chart-types/choosing-a-chart-type) | Office for National Statistics | P1 | CX-08 | screened | in_review | en | 2027-06-08 |
| R130 | [Crowdsourcing Graphical Perception: Using Mechanical Turk to Assess Visualization Design](https://idl.uw.edu/papers/crowdsourcing-graphical-perception) | Heer & Bostock | P1 | CX-08 | screened | in_review | en | 2027-06-08 |
| R131 | [Designing for Long Waits and Interruptions](https://www.nngroup.com/articles/designing-for-waits-and-interruptions/) | Nielsen Norman Group | P1 | CX-12, CX-11, CX-10 | screened | in_review | en | 2027-06-08 |
| R132 | [Best Practices for Designing SAP Fiori Apps (v1.145)](https://www.sap.com/design-system/fiori-design-web/v1-145/discover/sap-products/sap-s4hana-only/best-practices-for-designing-sap-fiori-apps) | SAP Fiori Design Web | P1 | CX-01, CX-02, CX-03, CX-05, CX-09 | screened | in_review | en | 2027-03-08 |
| R133 | [How the discovery phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works) | GOV.UK Service Manual | P0 | PD-01, PD-02, PD-03, PD-13 | screened | in_review | en | 2027-06-08 |
| R134 | [Learning about users and their needs](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs) | GOV.UK Service Manual | P1 | HF-02, PD-01, PD-03, UR-01 | screened | in_review | en | 2027-06-08 |
| R135 | [Problem Statements in UX Discovery](https://www.nngroup.com/articles/problem-statements/) | Maria Rosala / NN/g | P0 | PD-01, PD-02 | screened | in_review | en | 2027-06-08 |
| R136 | [Everyone Can Do Continuous Discovery—Even You! Here’s How](https://www.producttalk.org/getting-started-with-discovery/) | Product Talk / Teresa Torres | P1 | PD-01, PD-02, PD-06, PD-10 | screened | in_review | en | 2027-06-08 |
| R137 | [Opportunity Solution Tree](https://www.producttalk.org/glossary-discovery-opportunity-solution-tree/) | Product Talk | P1 | PD-01, PD-06, PD-10 | screened | in_review | en | 2027-06-08 |
| R138 | [Plan user research for your service](https://www.gov.uk/service-manual/user-research/plan-user-research-for-your-service) | GOV.UK Service Manual | P1 | UR-01, UR-03 | screened | in_review | en | 2027-06-08 |
| R139 | [Contextual research and observation](https://www.gov.uk/service-manual/user-research/contextual-research-and-observation) | GOV.UK Service Manual | P1 | UR-04, CX-01 | screened | in_review | en | 2027-06-08 |
| R140 | [Analyse a research session](https://www.gov.uk/service-manual/user-research/analyse-a-research-session) | GOV.UK Service Manual | P1 | UR-06, UR-07, PD-01 | screened | in_review | en | 2027-06-08 |
| R141 | [Writing Survey Questions](https://www.pewresearch.org/writing-survey-questions/) | Pew Research Center | P1 | UR-05, UR-11 | screened | in_review | en | 2027-06-08 |
| R142 | [Sample Size in Qualitative Interview Studies: Guided by Information Power](https://pubmed.ncbi.nlm.nih.gov/26613970/) | Malterud, Siersma & Guassora (2016) | P1 | UR-03, UR-04 | screened | in_review | en | 2027-06-08 |
| R143 | [Sample sizes for saturation in qualitative research: A systematic review of empirical tests](https://www.sciencedirect.com/science/article/pii/S0277953621008558) | Hennink & Kaiser (2022) | P1 | UR-03, UR-04 | screened | in_review | en | 2027-06-08 |
| R144 | [Tree Testing: Evaluate Menu Labels and Categories](https://www.nngroup.com/articles/tree-testing/) | Page Laubheimer / NN/g | P1 | UR-08, PD-04 | screened | in_review | en | 2027-06-08 |
| R145 | [Service Blueprints: Definition](https://www.nngroup.com/articles/service-blueprints-definition/) | NN/g | P1 | PD-13, UR-07 | screened | in_review | en | 2027-06-08 |
| R146 | [Making prototypes](https://www.gov.uk/service-manual/design/making-prototypes) | GOV.UK Service Manual | P1 | PD-07, PD-06, UR-09 | screened | in_review | en | 2027-06-08 |
| R147 | [How the alpha phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works) | GOV.UK Service Manual | P1 | PD-02, PD-06, PD-07, PD-10 | screened | in_review | en | 2027-06-08 |
| R148 | [Accessibility Principles](https://www.w3.org/WAI/fundamentals/accessibility-principles/) | W3C WAI | P0 | AX-01, AX-02 | screened | in_review | en | 2027-03-08 |
| R149 | [Digital Accessibility Foundations — Free Online Course](https://www.w3.org/WAI/courses/foundations-course/) | W3C WAI / UNESCO IITE | P1 | AX-01, AX-02, AX-10 | screened | in_review | en | 2027-03-08 |
| R150 | [Read Me First — ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/) | W3C WAI | P1 | AX-05, AX-11 | screened | in_review | en | 2027-03-08 |
| R151 | [Grid (Interactive Tabular Data and Layout Containers) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/grid/) | W3C WAI APG | P0 | AX-04, AX-05, AX-11, CX-03 | screened | in_review | en | 2027-03-08 |
| R152 | [Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) | W3C WAI APG | P1 | AX-04, AX-05, AX-11, UI-08 | screened | in_review | en | 2027-03-08 |
| R153 | [Easy Checks — A First Review of Web Accessibility](https://www.w3.org/WAI/test-evaluate/preliminary/) | W3C WAI | P0 | AX-10 | screened | in_review | en | 2027-03-08 |
| R154 | [Involving Users in Evaluating Web Accessibility](https://www.w3.org/WAI/test-evaluate/involving-users/) | W3C WAI | P1 | AX-10, AX-11, UR-09 | screened | in_review | en | 2027-03-08 |
| R155 | [An alt Decision Tree](https://www.w3.org/WAI/tutorials/images/decision-tree/) | W3C WAI | P1 | AX-06 | screened | in_review | en | 2027-03-08 |
| R156 | [Captions/Subtitles](https://www.w3.org/WAI/media/av/captions/) | W3C WAI | P1 | AX-06 | screened | in_review | en | 2027-03-08 |
| R157 | [Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/) | W3C COGA | P1 | AX-07, AX-11 | screened | in_review | en | 2027-03-08 |
| R158 | [Localization vs. Internationalization](https://www.w3.org/International/questions/qa-i18n.var) | W3C Internationalization | P0 | AX-09, AX-08 | screened | in_review | en | 2027-03-08 |
| R159 | [Date/Time Charts: Hebrew — CLDR 50](https://unicode.org/cldr/charts/50/verify/dates/he.html) | Unicode Consortium | P1 | AX-09, AX-08 | screened | in_review | en/he | 2027-03-08 |
| R160 | [Right to left — Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/right-to-left) | Apple Developer | P1 | AX-08, UI-05 | screened | in_review | en | 2027-03-08 |
| R161 | [ת״י 5568 חלק 1 — נגישות אתרי אינטרנט (ספטמבר 2023)](https://www.gov.il/BlobFolder/legalinfo/israeli_accessibility_standards_pdf/he/sitedocs_si-5568-1-september-2023.pdf) | מכון התקנים הישראלי | P0 | AX-02 | screened | in_review | he | 2027-03-08 |
| R162 | [נגישות אינטרנט — מידע ממשלתי](https://www.gov.il/he/Departments/Topics/internet_accessibility) | נציבות שוויון זכויות לאנשים עם מוגבלות | P1 | AX-02, AX-10 | screened | in_review | he | 2027-03-08 |
| R163 | [The design disciplines](https://www.theicod.org/en/professional-design/what-is-a-designer/design-disciplines) | International Council of Design | P0 | HF-01 | screened | in_review | en | 2027-06-09 |
| R164 | [Human Centered Design (HCD)](https://www.nist.gov/itl/iad/human-centered-technologies/human-factors-human-centered-design) | NIST | P0 | HF-02, PD-02 | screened | in_review | en | 2027-06-09 |
| R165 | [Usability Testing](https://www.nist.gov/programs-projects/usability-testing) | NIST | P0 | HF-07, UR-09 | screened | in_review | en | 2027-06-09 |
| R166 | [Reading 20: Heuristic Evaluation](https://web.mit.edu/6.813/www/sp16/classes/20-heuristic-evaluation/) | MIT 6.813/831 (2016) | P0 | HF-07, UR-10 | screened | in_review | en | 2027-06-09 |
| R167 | [Heuristic Evaluation](https://www.usabilitybok.org/heuristic-evaluation/) | Usability Body of Knowledge | P0 | HF-07, UR-10 | screened | in_review | en | 2027-06-09 |
| R168 | [The Double Diamond](https://www.designcouncil.org.uk/resources/the-double-diamond/) | Design Council | P0 | HF-02, PD-01, PD-02 | screened | in_review | en | 2027-06-09 |
| R169 | [The Magical Mystery Four: How is Working Memory Capacity Limited, and Why?](https://pmc.ncbi.nlm.nih.gov/articles/PMC2864034/) | Cowan (2010) | P0 | HF-04 | screened | in_review | en | 2027-06-09 |
| R170 | [Design as Communication](https://jnd.org/design-as-communication/) | Don Norman | P0 | HF-05, HF-06 | screened | in_review | en | 2027-06-09 |
| R171 | [Affordances and Design](https://jnd.org/affordances-and-design/) | Don Norman (2008 web publication) | P0 | HF-05, HF-06 | screened | in_review | en | 2027-06-09 |
| R172 | [Help Users Understand What Things are and How to Use Them](https://www.w3.org/WAI/WCAG2/supplemental/objectives/o1-understandable/) | W3C WAI | P0 | HF-04, HF-05, HF-06, AX-07 | screened | in_review | en | 2027-06-09 |
| R173 | [Ensure Processes Do Not Rely on Memory](https://www.w3.org/WAI/WCAG2/supplemental/objectives/o6-memory/) | W3C WAI | P0 | HF-04, AX-07 | screened | in_review | en | 2027-06-09 |
| R174 | [Understanding SC 4.1.3: Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) | W3C WAI WCAG 2.2 | P0 | HF-06, AX-05, PD-09 | screened | in_review | en | 2027-03-09 |
| R175 | [Writing style — Windows apps](https://learn.microsoft.com/en-us/windows/apps/design/style/writing-style) | Microsoft Learn | P1 | CW-01, CW-02, CW-04, CW-06 | screened | in_review | en | 2027-06-09 |
| R176 | [Windows Admin Center UI text and design style guide](https://learn.microsoft.com/en-us/windows-server/manage/windows-admin-center/extend/guides/ui-text-style-guide) | Microsoft Learn | P1 | CW-02, CW-04, CW-06, CW-08, CX-01 | screened | in_review | en | 2027-03-09 |
| R177 | [Notifications — Patterns](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications) | IBM Carbon Design System | P1 | CW-04, CW-06, CW-05, PD-09, CX-12 | screened | in_review | en | 2027-03-09 |
| R178 | [Notification — Component guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/notification/guidelines) | IBM Carbon Design System | P1 | CW-02, CW-04, PD-09 | screened | in_review | en | 2027-03-09 |
| R179 | [Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states) | IBM Carbon Design System | P1 | CW-04, CW-05, PD-09, CX-04 | screened | in_review | en | 2027-03-09 |
| R180 | [Button](https://design-system.service.gov.uk/components/button/) | GOV.UK Design System | P1 | CW-02, CW-05, UI-07 | screened | in_review | en | 2027-03-09 |
| R181 | [Text input](https://design-system.service.gov.uk/components/text-input/) | GOV.UK Design System | P1 | CW-03, CW-02, AX-05 | screened | in_review | en | 2027-03-09 |
| R182 | [Create a clear structure for your content](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-structure/) | GOV.UK content and publishing guidance | P1 | CW-08, CW-01, CW-02 | screened | in_review | en | 2027-06-09 |
| R183 | [Understand content design](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/plan-manage-content/understand-content-design/) | GOV.UK content and publishing guidance | P1 | CW-01, CW-08 | screened | in_review | en | 2027-06-09 |
| R184 | [Testing Content with Users](https://www.nngroup.com/articles/testing-content-websites/) | Nielsen Norman Group | P1 | CW-09, UR-09 | screened | in_review | en | 2027-06-09 |
| R185 | [Manage existing GOV.UK content](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/plan-manage-content/manage-existing-govuk-content/) | GOV.UK content and publishing guidance | P1 | CW-09, CW-08 | screened | in_review | en | 2027-06-09 |
| R186 | [Use the right tone](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/right-tone/) | GOV.UK content and publishing guidance | P1 | CW-06, CW-07 | screened | in_review | en | 2027-06-09 |
| R187 | [מדריך אפיון השפה הממשלתית — מסמך PDF](https://harhayeda.gov.il/media/hnuiplox/1757068613_%D7%9E%D7%93%D7%A8%D7%99%D7%9A_%D7%90%D7%A4%D7%99%D7%95%D7%9F_%D7%A9%D7%A4%D7%94_101124.pdf) | מערך הדיגיטל הלאומי | P1 | CW-01, CW-06, CW-07, CX-01 | screened | in_review | he | 2027-06-09 |
| R188 | [Design Tokens Format Module 2025.10](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/) | Design Tokens Community Group | P1 | UI-09, UI-10, UI-13 | screened | in_review | en | 2027-03-09 |
| R189 | [Customize Theme](https://ant.design/docs/react/customize-theme/?locale=en-US) | Ant Design | P1 | UI-09, UI-10, UI-13 | screened | in_review | en | 2027-03-09 |
| R190 | [Themes — Overview](https://www.carbondesignsystem.com/building-blocks/foundations/themes/overview) | IBM Carbon Design System | P1 | UI-03, UI-09, UI-13 | screened | in_review | en | 2027-03-09 |
| R191 | [Design tokens overview](https://www.patternfly.org/foundations-and-styles/design-tokens/overview/) | PatternFly | P1 | UI-09, UI-10, UI-13 | screened | in_review | en | 2027-03-09 |
| R192 | [Create an accessible and personalized theme and brand with Material Design 3](https://developer.android.com/codelabs/m3-design-theming) | Google Android Developers | P1 | UI-03, UI-09, UI-11, UI-13 | screened | in_review | en | 2027-03-09 |
| R193 | [SAP Design System (v1.139)](https://www.sap.com/design-system/fiori-design-web/v1-139/discover/sap-design-system/sap-fiori) | SAP Fiori Design Web | P1 | UI-09, UI-10, UI-13 | screened | in_review | en | 2027-03-09 |
| R194 | [Introduction — Radix Primitives](https://www.radix-ui.com/primitives/docs/overview/introduction) | Radix | P1 | UI-07, UI-08, UI-10 | screened | in_review | en | 2027-03-09 |
| R195 | [Composition — Radix Primitives](https://www.radix-ui.com/primitives/docs/guides/composition) | Radix | P1 | UI-08, UI-10, AX-05 | screened | in_review | en | 2027-03-09 |
| R196 | [Contribution criteria](https://design-system.service.gov.uk/community/contribution-criteria/) | GOV.UK Design System | P1 | UI-10, UI-12, UI-13 | screened | in_review | en | 2027-03-09 |
| R197 | [USWDS component lifecycle](https://designsystem.digital.gov/components/lifecycle/) | U.S. Web Design System | P1 | UI-10, UI-13 | screened | in_review | en | 2027-03-09 |
| R198 | [Component checklist](https://www.carbondesignsystem.com/getting-started/contributing/component-checklist) | IBM Carbon Design System | P1 | UI-10, UI-12, UI-13 | screened | in_review | en | 2027-03-09 |
| R199 | [What's a story?](https://storybook.js.org/docs/get-started/whats-a-story/) | Storybook | P1 | UI-08, UI-10, UI-12, UI-13 | screened | in_review | en | 2027-03-09 |
| R200 | [Accessibility tests](https://storybook.js.org/docs/writing-tests/accessibility-testing/) | Storybook | P1 | UI-12, UI-13, AX-10, AX-11 | screened | in_review | en | 2027-03-09 |
| R201 | [Visual tests](https://storybook.js.org/docs/writing-tests/visual-testing/) | Storybook | P1 | UI-12, UI-13 | screened | in_review | en | 2027-03-09 |
| R202 | [Design tokens explained](https://atlassian.design/foundations/tokens/design-tokens/) | Atlassian Design | P1 | UI-09, UI-10, UI-13 | screened | in_review | en | 2027-03-09 |
| R203 | [USWDS maturity model](https://designsystem.digital.gov/maturity-model/) | U.S. Web Design System | P1 | UI-13 | screened | in_review | en | 2027-03-09 |
| R204 | [Course overview: Figma Design for beginners (2025)](https://help.figma.com/hc/en-us/articles/30848209492887-Course-overview-Figma-Design-for-beginners-2025) | Figma Learn | P1 | UI-11 | screened | in_review | en | 2027-03-09 |
| R205 | [FD4B: Navigate Figma Design files](https://help.figma.com/hc/en-us/articles/30925881896727-FD4B-Navigate-Figma-Design-files) | Figma Learn | P1 | UI-11 | screened | in_review | en | 2027-03-09 |
| R206 | [Frames in Figma Design](https://help.figma.com/hc/en-us/articles/360041539473-Frames-in-Figma-Design) | Figma Learn | P1 | UI-11, UI-06 | screened | in_review | en | 2027-03-09 |
| R207 | [Create and manage pages](https://help.figma.com/hc/en-us/articles/360038511293-Create-and-manage-pages) | Figma Learn | P1 | UI-11 | screened | in_review | en | 2027-03-09 |
| R208 | [Export static designs from Figma](https://help.figma.com/hc/en-us/articles/360040028114-Export-static-designs-from-Figma) | Figma Learn | P1 | UI-11, PD-12 | screened | in_review | en | 2027-03-09 |
| R209 | [Apply constraints to define how layers resize](https://help.figma.com/hc/en-us/articles/360039957734-Apply-constraints-to-define-how-layers-resize) | Figma Learn | P1 | UI-06, UI-11 | screened | in_review | en | 2027-03-09 |
| R210 | [Create a responsive card with auto layout and constraints](https://help.figma.com/hc/en-us/articles/18894664907287-Create-a-responsive-card-with-auto-layout-and-constraints) | Figma Learn | P1 | UI-04, UI-06, UI-11 | screened | in_review | en | 2027-03-09 |
| R211 | [Components collection: Components fundamentals](https://help.figma.com/hc/en-us/articles/39635555294743-Components-collection-Components-fundamentals) | Figma Learn | P1 | UI-10, UI-11 | screened | in_review | en | 2027-03-09 |
| R212 | [Explore component properties](https://help.figma.com/hc/en-us/articles/5579474826519-Explore-component-properties) | Figma Learn | P1 | UI-08, UI-10, UI-11 | screened | in_review | en | 2027-03-09 |
| R213 | [Create and use variants](https://help.figma.com/hc/en-us/articles/360056440594-Create-and-use-variants) | Figma Learn | P1 | UI-08, UI-10, UI-11 | screened | in_review | en | 2027-03-09 |
| R214 | [Overview of variables, collections, and modes](https://help.figma.com/hc/en-us/articles/14506821864087-Overview-of-variables-collections-and-modes) | Figma Learn | P1 | UI-09, UI-10, UI-11, UI-13 | screened | in_review | en | 2027-03-09 |
| R215 | [Create and manage variables and collections](https://help.figma.com/hc/en-us/articles/15145852043927-Create-and-manage-variables-and-collections) | Figma Learn | P1 | UI-09, UI-11 | screened | in_review | en | 2027-03-09 |
| R216 | [Components collection: Library fundamentals](https://help.figma.com/hc/en-us/articles/39723547036055-Components-collection-Library-fundamentals) | Figma Learn | P1 | UI-10, UI-11, UI-13 | screened | in_review | en | 2027-03-09 |
| R217 | [Guide to prototyping in Figma](https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma) | Figma Learn | P1 | PD-07, UI-08, UI-11 | screened | in_review | en | 2027-03-09 |
| R218 | [Create and manage prototype flows](https://help.figma.com/hc/en-us/articles/360039823894-Create-and-manage-prototype-flows) | Figma Learn | P1 | PD-07, UI-11 | screened | in_review | en | 2027-03-09 |
| R219 | [Share files and prototypes](https://help.figma.com/hc/en-us/articles/360040531773-Share-files-and-prototypes) | Figma Learn | P1 | PD-12, UI-11 | screened | in_review | en | 2027-03-09 |
| R220 | [Guide to Dev Mode in Figma](https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode-in-Figma) | Figma Learn | P1 | PD-12, UI-11, UI-13 | screened | in_review | en | 2027-03-09 |
| R221 | [Compare Figma plans and features](https://help.figma.com/hc/en-us/articles/360040328273-Compare-Figma-plans-and-features) | Figma Learn | P1 | UI-11, UI-13 | screened | in_review | en | 2027-03-09 |
| R222 | [Starter plan overview](https://help.figma.com/hc/en-us/articles/13838684089751-Starter-plan-overview) | Figma Learn | P1 | UI-11 | screened | in_review | en | 2027-03-09 |
| R223 | [Figma Community copyright and licensing](https://help.figma.com/hc/en-us/articles/360042296374-Figma-Community-copyright-and-licensing) | Figma Learn | P1 | UI-11, UI-13 | screened | in_review | en | 2027-03-09 |
| R224 | [Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) | Autio et al. / NIST | P1 | X-01, X-03, X-05 | screened | in_review | en | 2027-03-09 |
| R225 | [The Effects of Generative AI on Design Fixation and Divergent Thinking](https://hcirxiv.org/2024.chi.1018/) | Wadinambiarachchi et al. / CHI 2024 | P1 | PD-06, X-03, X-06 | screened | in_review | en | 2027-03-09 |
| R226 | [The Impact of Generative AI on Critical Thinking](https://www.microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/) | Lee et al. / CHI 2025 | P1 | X-03, X-06, LS-12 | screened | in_review | en | 2027-03-09 |
| R227 | [Generative AI enhances individual creativity but reduces the collective diversity of novel content](https://pubmed.ncbi.nlm.nih.gov/38996021/) | Doshi & Hauser / Science Advances | P1 | PD-06, X-03, X-06 | screened | in_review | en | 2027-03-09 |
| R228 | [Synthetic Users: If, When, and How to Use AI-Generated Research](https://www.nngroup.com/articles/synthetic-users/) | Nielsen Norman Group | P1 | UR-03, UR-04, UR-07, X-03 | screened | in_review | en | 2027-03-09 |
| R229 | [Synthetic Users vs. Human Respondents: Same Conclusion, Less Variation](https://www.nngroup.com/articles/synthetic-users-vs-human-respondents/) | Nielsen Norman Group | P1 | UR-05, UR-07, X-03 | screened | in_review | en | 2027-01-09 |
| R230 | [Accelerating Research with AI](https://www.nngroup.com/articles/research-with-ai/) | Nielsen Norman Group | P1 | UR-01, UR-04, UR-06, UR-09, X-03 | screened | in_review | en | 2027-03-09 |
| R231 | [Using AI for UX Work: Study Guide](https://www.nngroup.com/articles/ai-work-study-guide/) | Nielsen Norman Group | P1 | X-03, CW-01, UR-01 | screened | in_review | en | 2027-01-09 |
| R232 | [The Core Skill of Design in the AI Era: Critique](https://www.nngroup.com/articles/ai-era-critique/) | Adam Elman / Nielsen Norman Group | P1 | UI-12, X-02, X-03, X-06 | screened | in_review | en | 2027-03-09 |
| R233 | [Can AI Generate Good Designs from Raw User Data?](https://www.nngroup.com/articles/raw-data-vs-synthesized-data/) | Nielsen Norman Group | P1 | UR-06, PD-07, UI-12, X-03 | screened | in_review | en | 2027-01-09 |
| R234 | [How Research Context Affects AI-Generated Interfaces: Methodology](https://www.nngroup.com/articles/context-study-methodology/) | Megan Chan & Rachel Banawa / Nielsen Norman Group | P1 | UR-06, PD-07, X-03, X-05 | screened | in_review | en | 2027-01-09 |
| R235 | [AI Prototyping in Real Design Contexts](https://www.nngroup.com/articles/ai-prototyping/) | Nielsen Norman Group | P1 | PD-07, UI-12, X-03 | screened | in_review | en | 2027-01-09 |
| R236 | [User Needs + Defining Success](https://pair.withgoogle.com/guidebook-v2/chapter/user-needs/) | Google PAIR / People + AI Guidebook | P1 | PD-01, PD-03, X-03 | screened | in_review | en | 2027-03-09 |
| R237 | [Errors + Graceful Failure](https://pair.withgoogle.com/guidebook-v2/chapter/errors-failing/) | Google PAIR / People + AI Guidebook | P1 | PD-08, PD-09, CW-04, X-03 | screened | in_review | en | 2027-03-09 |
| R238 | [Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/) | Microsoft HAX Toolkit | P1 | HF-10, PD-08, X-03 | screened | in_review | en | 2027-03-09 |
| R239 | [Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) | OpenAI developer documentation | P1 | X-03, X-05, X-06 | screened | in_review | en | 2027-01-09 |
| R240 | [Data controls in ChatGPT](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt) | OpenAI Help Center | P1 | X-01, X-03 | screened | in_review | en | 2027-01-09 |
| R241 | [Get started with Figma AI](https://help.figma.com/hc/en-us/articles/23870272542231-Get-started-with-Figma-AI) | Figma Learn | P1 | UI-11, CW-01, PD-07, X-03 | screened | in_review | en | 2027-01-09 |
| R242 | [Use First Draft with Figma AI](https://help.figma.com/hc/en-us/articles/23955143044247-Use-First-Draft-with-Figma-AI) | Figma Learn | P1 | UI-11, PD-07, X-03 | screened | in_review | en | 2027-01-09 |
| R243 | [Manage AI settings and content training for your team or organization](https://help.figma.com/hc/en-us/articles/17725942479127-Manage-AI-settings-and-content-training-for-your-team-or-organization) | Figma Learn | P1 | X-01, X-03, UI-11 | screened | in_review | en | 2027-01-09 |
| R244 | [How Figma AI credits work](https://help.figma.com/hc/en-us/articles/33459875669015-How-Figma-AI-credits-work) | Figma Learn | P1 | UI-11, X-03 | screened | in_review | en | 2027-01-09 |
| R245 | [How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works) | MDN Web Docs | P1 | X-04, PD-12 | screened | in_review | en | 2027-03-09 |
| R246 | [Can There Ever Be Too Many Options? A Meta-Analytic Review of Choice Overload](https://doi.org/10.1086/651235) | Scheibehenne, Greifeneder & Todd | P1 | HF-08 | screened | in_review | en | 2027-06-09 |
| R247 | [Choice overload: A conceptual review and meta-analysis](https://doi.org/10.1016/j.jcps.2014.08.002) | Chernev, Böckenholt & Goodman | P1 | HF-08 | screened | in_review | en | 2027-06-09 |
| R248 | [When and why defaults influence decisions: a meta-analysis of default effects](https://doi.org/10.1017/bpp.2018.43) | Jachimowicz et al. | P1 | HF-08, X-01 | screened | in_review | en | 2027-06-09 |
| R249 | [How Relevant is Hick's Law for HCI?](https://doi.org/10.1145/3313831.3376878) | Liu, Gori, Rioul, Beaudouin-Lafon & Guiard | P1 | HF-08 | screened | in_review | en | 2027-06-09 |
| R250 | [Preventing User Errors: Slips](https://www.nngroup.com/articles/slips/) | Nielsen Norman Group | P1 | HF-09, PD-09 | screened | in_review | en | 2027-06-09 |
| R251 | [Preventing User Errors: Mistakes](https://www.nngroup.com/articles/user-mistakes/) | Nielsen Norman Group | P1 | HF-09, PD-09, CW-05 | screened | in_review | en | 2027-06-09 |
| R252 | [Toward a Theory of Situation Awareness in Dynamic Systems](https://doi.org/10.1518/001872095779049543) | Mica R. Endsley | P1 | HF-10, CX-08 | screened | in_review | en | 2027-06-09 |
| R253 | [A model for types and levels of human interaction with automation](https://doi.org/10.1109/3468.844354) | Parasuraman, Sheridan & Wickens | P1 | HF-10, X-03 | screened | in_review | en | 2027-06-09 |
| R254 | [Guidelines for human-AI interaction: eighteen best practices for human-centered AI design](https://www.microsoft.com/en-us/research/articles/guidelines-for-human-ai-interaction-eighteen-best-practices-for-human-centered-ai-design/) | Microsoft Research | P1 | HF-10, PD-08, X-03 | screened | in_review | en | 2027-06-09 |
| R255 | [Systematic review of distributed practice and retrieval practice in health professions education](https://doi.org/10.1007/s10459-023-10274-3) | Trumble, Lodge, Mandrusiak & Forbes | P1 | LS-06 | screened | in_review | en | 2027-06-09 |
| R256 | [A Meta-Analysis of the Effectiveness and Boundary Conditions of Retrieval Practice, Distributed Practice, and Interleaved Practice in Authentic School Classrooms](https://doi.org/10.1007/s10648-026-10225-5) | Ruitenburg, Goos, Lambert, Kirschner, Jarodzka & Camp | P1 | LS-06 | screened | in_review | en | 2027-06-09 |
| R257 | [Best Practices for Survey Research](https://aapor.org/standards-and-ethics/best-practices/) | AAPOR | P1 | UR-03, UR-05 | screened | in_review | en | 2027-06-09 |
| R258 | [Evaluating Online Nonprobability Surveys](https://www.pewresearch.org/2016/05/02/evaluating-online-nonprobability-surveys/) | Pew Research Center | P1 | UR-05 | screened | in_review | en | 2027-06-09 |
| R259 | [Creating an experience map](https://www.gov.uk/service-manual/user-research/creating-an-experience-map) | GOV.UK Service Manual | P1 | UR-06, UR-07 | screened | in_review | en | 2027-06-09 |
| R260 | [Jobs to Be Done Theory](https://www.christenseninstitute.org/theory/jobs-to-be-done/) | Christensen Institute | P1 | UR-07, PD-01 | screened | in_review | en | 2027-06-09 |
| R261 | [Card Sorting vs. Tree Testing](https://www.nngroup.com/articles/card-sorting-tree-testing-differences/) | Nielsen Norman Group | P1 | UR-08 | screened | in_review | en | 2027-06-09 |
| R262 | [Interpreting Tree Test Results](https://www.nngroup.com/articles/interpreting-tree-test-results/) | Nielsen Norman Group | P1 | UR-08, UR-09 | screened | in_review | en | 2027-06-09 |
| R263 | [Patterns of trustworthy experimentation: Pre-experiment stage](https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-pre-experiment-stage/) | Microsoft Research | P1 | UR-11, PD-11 | screened | in_review | en | 2027-06-09 |
| R264 | [Patterns of trustworthy experimentation: During-experiment stage](https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-during-experiment-stage/) | Microsoft Research | P1 | UR-11, PD-11 | screened | in_review | en | 2027-06-09 |
| R265 | [Patterns of trustworthy experimentation: Post-experiment stage](https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-post-experiment-stage/) | Microsoft Research | P1 | UR-11, PD-11 | screened | in_review | en | 2027-06-09 |
| R266 | [Controlled experiments on the web: survey and practical guide](https://doi.org/10.1007/s10618-008-0114-1) | Kohavi et al. | P1 | UR-11 | screened | in_review | en | 2027-06-09 |
| R267 | [Terms of Service](https://mobbin.com/terms) | Mobbin | P1 | X-01, X-05 | screened | in_review | en | 2027-03-09 |
| R268 | [Acceptable Use Policy](https://mobbin.com/acceptable-use) | Mobbin | P1 | X-01, X-05 | screened | in_review | en | 2027-03-09 |
| R269 | [How to use the Lean UX Canvas](https://jeffgothelf.com/blog/how-to-use-the-lean-ux-canvas/) | Jeff Gothelf | P1 | PD-01, PD-02, PD-03 | screened | in_review | en | 2027-06-09 |
| R270 | [Organising your site](https://websitebuilder.service.justice.gov.uk/designing-your-site/site-structure/) | UK Ministry of Justice | P1 | PD-04 | screened | in_review | en | 2027-06-09 |
| R271 | [User Flows](https://ixdf.org/literature/topics/user-flows) | Interaction Design Foundation | P1 | PD-05 | screened | in_review | en | 2027-06-09 |
| R272 | [Parallel Prototyping Leads to Better Design Results, More Divergence, and Increased Self-Efficacy](https://doi.org/10.1145/1879831.1879836) | Dow et al. | P1 | PD-06, PD-07 | screened | in_review | en | 2027-06-09 |
| R273 | [What do Prototypes Prototype?](https://doi.org/10.1016/B978-044481862-1/50082-0) | Houde & Hill | P1 | PD-07 | screened | in_review | en | 2027-06-09 |
| R274 | [Disclosure (Show/Hide) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) | W3C WAI APG | P1 | PD-08, UI-08, AX-05 | screened | in_review | en | 2027-06-09 |
| R275 | [Check answers](https://design-system.service.gov.uk/patterns/check-answers/) | GOV.UK Design System | P1 | PD-08, PD-09, CW-05 | screened | in_review | en | 2027-06-09 |
| R276 | [Confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/) | GOV.UK Design System | P1 | PD-09, CW-04 | screened | in_review | en | 2027-06-09 |
| R277 | [Problem with the service pages](https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/) | GOV.UK Design System | P1 | PD-09, CW-04 | screened | in_review | en | 2027-06-09 |
| R278 | [What is an MVP?](https://leanstartup.co/resources/articles/what-is-an-mvp/) | Eric Ries / Lean Startup | P1 | PD-10 | screened | in_review | en | 2027-06-09 |
| R279 | [RICE: Simple prioritization for product managers](https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers) | Intercom | P1 | PD-10 | screened | in_review | en | 2027-06-09 |
| R280 | [Measuring the User Experience on a Large Scale: User-Centered Metrics for Web Applications](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/) | Rodden, Hutchinson & Fu / Google | P1 | PD-11, UR-11 | screened | in_review | en | 2027-06-09 |
| R281 | [Iterate and improve frequently](https://www.gov.uk/service-manual/service-standard/point-8-iterate-and-improve-frequently) | GOV.UK Service Standard | P1 | PD-11, PD-13 | screened | in_review | en | 2027-06-09 |
| R282 | [Have a multidisciplinary team](https://www.gov.uk/service-manual/service-standard/point-6-have-a-multidisciplinary-team) | GOV.UK Service Standard | P1 | PD-12, X-02 | screened | in_review | en | 2027-06-09 |
| R283 | [What each role does in a service team](https://www.gov.uk/service-manual/the-team/what-each-role-does-in-service-team) | GOV.UK Service Manual | P1 | PD-12, X-02 | screened | in_review | en | 2027-06-09 |
| R284 | [Designer role standard](https://design.homeoffice.gov.uk/design-and-content/professional-standards/designer-role-standard) | UK Home Office | P1 | PD-12, X-02 | screened | in_review | en | 2027-06-09 |
| R285 | [Optimize design files for developer handoff](https://help.figma.com/hc/en-us/articles/360040521453-Optimize-design-files-for-developer-handoff) | Figma Learn | P1 | PD-12, UI-11 | screened | in_review | en | 2027-03-09 |
| R286 | [Service blueprinting](https://www2.local.gov.uk/our-support/transformation/transformation-capability-framework/design-blueprinting) | Local Government Association | P1 | PD-13 | screened | in_review | en | 2027-06-09 |
| R287 | [Building a service blueprint](https://design-histories.education.gov.uk/communicating-funding-beta/building-a-service-blueprint) | UK Department for Education | P1 | PD-13 | screened | in_review | en | 2027-06-09 |
| R288 | [Make It Big! The Effect of Font Size and Line Spacing on Online Readability](https://doi.org/10.1145/2858036.2858204) | Rello, Pielot & Marcos | P1 | UI-02, AX-03 | screened | in_review | en | 2027-06-09 |
| R289 | [Understanding SC 2.5.8: Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) | W3C WAI | P1 | AX-04, UI-05, HF-08 | screened | in_review | en | 2027-06-09 |
| R290 | [Understanding SC 1.4.10: Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) | W3C WAI | P1 | AX-03, UI-06 | screened | in_review | en | 2027-06-09 |
| R291 | [Media queries](https://web.dev/learn/design/media-queries/) | web.dev | P1 | UI-06, X-04 | screened | in_review | en | 2027-03-09 |
| R292 | [Fitts' Law as a Research and Design Tool in Human-Computer Interaction](https://www.yorku.ca/mack/hci1992.html) | I. Scott MacKenzie | P1 | HF-08, AX-04 | screened | in_review | en | 2027-06-09 |
| R293 | [The information capacity of the human motor system in controlling the amplitude of movement](https://doi.org/10.1037/h0055392) | Paul M. Fitts | P1 | HF-08, AX-04 | screened | in_review | en | 2027-06-09 |

| R294 | [Database design basics](https://support.microsoft.com/en-us/access/database-design-basics) | Microsoft Support | P1 | CX-02 | screened | in_review | en | 2027-03-14 |
| R295 | [Structuring forms](https://www.gov.uk/service-manual/design/form-structure) | GOV.UK Service Manual | P1 | CX-05, CW-03 | screened | in_review | en | 2027-03-14 |
| R296 | [Recover from validation errors](https://design-system.service.gov.uk/patterns/validation/) | GOV.UK Design System | P1 | CX-05, CW-04, PD-09 | screened | in_review | en | 2027-03-14 |
| R297 | [Effects of workload, work complexity, and repeated alerts on alert fatigue in a clinical decision support system](https://link.springer.com/article/10.1186/s12911-017-0430-8) | Jessica S. Ancker et al. | P1 | CX-12 | screened | in_review | en | 2027-03-14 |
| R298 | [The effects of cues on task interruption recovery in a concurrent multitasking environment](https://pmc.ncbi.nlm.nih.gov/articles/PMC12271330/) | Yueyuan Chen et al. | P1 | CX-12 | screened | in_review | en | 2027-03-14 |
| R299 | [Contextual cues aid recovery from interruption: the role of associative activation](https://pubmed.ncbi.nlm.nih.gov/16938050/) | Helen M. Hodgetts and Dylan M. Jones | P1 | CX-12 | screened | in_review | en | 2027-03-14 |
| R300 | [Complex Images](https://www.w3.org/WAI/tutorials/images/complex/) | W3C WAI | P1 | AX-06, AX-11, CX-08 | screened | in_review | en | 2027-03-14 |
| R301 | [Understanding SC 3.3.2: Labels or Instructions](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) | W3C WAI | P1 | CW-03, AX-05, AX-07 | screened | in_review | en | 2027-03-14 |

## כיסוי לפי אשכול
| אשכול | כמות רשומות | מקור |
|---|---:|---|
| HF-01 — יסודות המקצוע | 7 | R001, R002, R003, R076, R081, R082, R163 |
| HF-02 — עיצוב ממוקד אדם | 9 | R001, R012, R045, R075, R078, R081, R134, R164, R168 |
| HF-03 — תפיסה חזותית | 3 | R015, R109, R110 |
| HF-04 — זיכרון ולמידת ממשק | 4 | R004, R169, R172, R173 |
| HF-05 — מודלים מנטליים | 4 | R005, R170, R171, R172 |
| HF-06 — עקרונות אינטראקציה אנושית | 5 | R048, R170, R171, R172, R174 |
| HF-07 — שימושיות והיוריסטיקות | 7 | R004, R077, R079, R080, R165, R166, R167 |
| HF-08 — קבלת החלטות | 7 | R246, R247, R248, R249, R289, R292, R293 |
| HF-09 — שגיאות אנוש | 3 | R004, R250, R251 |
| HF-10 — גורמי אנוש מתקדמים | 5 | R017, R238, R252, R253, R254 |
| UR-01 — תכנון מחקר | 9 | R001, R006, R007, R045, R049, R134, R138, R230, R231 |
| UR-02 — מחקר משני | 2 | R049, R055 |
| UR-03 — גיוס ואתיקה | 8 | R007, R009, R041, R138, R142, R143, R228, R257 |
| UR-04 — מחקר איכותני | 8 | R006, R008, R042, R139, R142, R143, R228, R230 |
| UR-05 — מחקר כמותי | 6 | R006, R043, R141, R229, R257, R258 |
| UR-06 — סינתזה | 6 | R042, R140, R230, R233, R234, R259 |
| UR-07 — מודלים מבוססי מחקר | 7 | R013, R140, R145, R228, R229, R259, R260 |
| UR-08 — בדיקות ארכיטקטורת מידע | 5 | R006, R040, R144, R261, R262 |
| UR-09 — בדיקות שימושיות | 10 | R001, R010, R080, R107, R146, R154, R165, R184, R230, R262 |
| UR-10 — ביקורת מומחים | 5 | R011, R079, R080, R166, R167 |
| UR-11 — ניסויים ומדידה מתקדמת | 8 | R006, R043, R141, R263, R264, R265, R266, R280 |
| PD-01 — הגדרת בעיה וערך | 13 | R012, R014, R045, R133, R134, R135, R136, R137, R140, R168, R236, R260, R269 |
| PD-02 — תהליך עיצוב | 10 | R012, R075, R081, R133, R135, R136, R147, R164, R168, R269 |
| PD-03 — דרישות ואילוצים | 5 | R050, R133, R134, R236, R269 |
| PD-04 — ארכיטקטורת מידע | 3 | R040, R144, R270 |
| PD-05 — תהליכי משתמש | 2 | R013, R271 |
| PD-06 — רעיונאות וחלופות | 8 | R012, R136, R137, R146, R147, R225, R227, R272 |
| PD-07 — Wireframes ופרוטוטייפ | 12 | R010, R146, R147, R217, R218, R233, R234, R235, R241, R242, R272, R273 |
| PD-08 — דפוסי אינטראקציה | 7 | R016, R044, R237, R238, R254, R274, R275 |
| PD-09 — מצבי מערכת | 13 | R004, R030, R174, R177, R178, R179, R237, R250, R251, R275, R276, R277, R296 |
| PD-10 — תעדוף ו-MVP | 6 | R051, R136, R137, R147, R278, R279 |
| PD-11 — מדדי מוצר ואיטרציה | 7 | R014, R047, R263, R264, R265, R280, R281 |
| PD-12 — שיתוף פעולה ומסירה | 10 | R002, R050, R208, R219, R220, R245, R282, R283, R284, R285 |
| PD-13 — חשיבה מערכתית ושירותים | 6 | R013, R133, R145, R281, R286, R287 |
| UI-01 — קומפוזיציה והיררכיה | 5 | R015, R082, R101, R109, R110 |
| UI-02 — טיפוגרפיה | 5 | R101, R108, R111, R113, R288 |
| UI-03 — צבע | 6 | R015, R104, R111, R112, R190, R192 |
| UI-04 — Layout וריווח | 7 | R015, R039, R102, R103, R110, R113, R210 |
| UI-05 — איקונוגרפיה ודימויים | 6 | R053, R105, R106, R112, R160, R289 |
| UI-06 — רספונסיביות | 8 | R025, R039, R103, R206, R209, R210, R290, R291 |
| UI-07 — רכיבי ממשק | 4 | R018, R020, R180, R194 |
| UI-08 — מצבי רכיבים ואינטראקציות | 10 | R021, R023, R152, R194, R195, R199, R212, R213, R217, R274 |
| UI-09 — יסודות Design System | 11 | R052, R104, R188, R189, R190, R191, R192, R193, R202, R214, R215 |
| UI-10 — בנייה ותחזוקת רכיבים | 17 | R052, R188, R189, R191, R193, R194, R195, R196, R197, R198, R199, R202, R211, R212, R213, R214, R216 |
| UI-11 — Figma ככלי עבודה | 27 | R039, R192, R204, R205, R206, R207, R208, R209, R210, R211, R212, R213, R214, R215, R216, R217, R218, R219, R220, R221, R222, R223, R241, R242, R243, R244, R285 |
| UI-12 — ביקורת UI ואיכות | 13 | R011, R102, R105, R106, R107, R196, R198, R199, R200, R201, R232, R233, R235 |
| UI-13 — Design Systems מתקדמים | 20 | R052, R188, R189, R190, R191, R192, R193, R196, R197, R198, R199, R200, R201, R202, R203, R214, R216, R220, R221, R223 |
| CX-01 — הבנת סביבת עבודה | 7 | R016, R017, R117, R132, R139, R176, R187 |
| CX-02 — מודל נתונים למעצבים | 3 | R122, R132, R294 |
| CX-03 — טבלאות עתירות מידע | 6 | R018, R020, R118, R120, R132, R151 |
| CX-04 — חיפוש וסינון | 3 | R020, R119, R179 |
| CX-05 — טפסים ותהליכים מורכבים | 8 | R021, R044, R121, R125, R126, R132, R295, R296 |
| CX-06 — פעולות על רשומות | 5 | R018, R020, R118, R120, R121 |
| CX-07 — תפקידים והרשאות | 2 | R123, R124 |
| CX-08 — Dashboards וויזואליזציה | 6 | R014, R019, R129, R130, R252, R300 |
| CX-09 — Workflows ותהליכי סטטוס | 4 | R121, R125, R127, R132 |
| CX-10 — התאמה למשתמשים מנוסים | 4 | R016, R117, R118, R131 |
| CX-11 — זמן אמת ועבודה משותפת | 3 | R121, R128, R131 |
| CX-12 — תכנון תפעולי מתקדם | 8 | R016, R017, R117, R131, R177, R297, R298, R299 |
| AX-01 — יסודות הכלה | 4 | R022, R038, R148, R149 |
| AX-02 — WCAG | 5 | R022, R148, R149, R161, R162 |
| AX-03 — נגישות חזותית | 6 | R022, R111, R112, R113, R288, R290 |
| AX-04 — קלט וניווט | 7 | R022, R023, R151, R152, R289, R292, R293 |
| AX-05 — סמנטיקה וטכנולוגיות מסייעות | 10 | R022, R023, R150, R151, R152, R174, R181, R195, R274, R301 |
| AX-06 — תוכן ומדיה | 4 | R022, R155, R156, R300 |
| AX-07 — נגישות קוגניטיבית | 5 | R022, R157, R172, R173, R301 |
| AX-08 — RTL וטקסט דו-כיווני | 6 | R025, R026, R108, R158, R159, R160 |
| AX-09 — לוקליזציה | 2 | R158, R159 |
| AX-10 — בדיקות נגישות | 6 | R024, R149, R153, R154, R162, R200 |
| AX-11 — נגישות מתקדמת | 9 | R022, R023, R150, R151, R152, R154, R157, R200, R300 |
| CW-01 — יסודות כתיבה | 9 | R027, R028, R029, R175, R182, R183, R187, R231, R241 |
| CW-02 — מינוח ושמות | 7 | R029, R175, R176, R178, R180, R181, R182 |
| CW-03 — טפסים והנחיות | 7 | R021, R028, R030, R044, R181, R295, R301 |
| CW-04 — משוב ומצבי מערכת | 11 | R028, R030, R175, R176, R177, R178, R179, R237, R276, R277, R296 |
| CW-05 — פעולות רגישות | 5 | R177, R179, R180, R251, R275 |
| CW-06 — Voice & Tone | 7 | R027, R029, R175, R176, R177, R186, R187 |
| CW-07 — כתיבה בעברית | 5 | R026, R027, R028, R186, R187 |
| CW-08 — ארכיטקטורת תוכן | 4 | R176, R182, R183, R185 |
| CW-09 — הערכת תוכן | 2 | R184, R185 |
| LS-01 — ניתוח לומדים | 7 | R031, R046, R083, R084, R085, R086, R091 |
| LS-02 — מיפוי מיומנויות | 5 | R001, R002, R032, R046, R087 |
| LS-03 — תכנון הוראה | 6 | R032, R033, R046, R114, R115, R116 |
| LS-04 — למידה וקוגניציה | 7 | R031, R037, R056, R057, R085, R086, R093 |
| LS-05 — הנגשת ידע למתחילים | 9 | R031, R035, R037, R056, R057, R063, R114, R115, R116 |
| LS-06 — תרגול וזיכרון | 13 | R035, R036, R037, R058, R059, R060, R061, R062, R064, R065, R066, R255, R256 |
| LS-07 — הערכה | 7 | R033, R034, R067, R069, R072, R073, R074 |
| LS-08 — מחוונים ומשוב | 8 | R031, R034, R068, R069, R070, R071, R074, R100 |
| LS-09 — למידה עצמאית | 10 | R031, R035, R036, R058, R069, R071, R084, R088, R089, R090 |
| LS-10 — עיצוב חוויית למידה | 7 | R038, R089, R091, R092, R093, R094, R095 |
| LS-11 — שיפור הכשרה | 4 | R064, R096, R115, R116 |
| LS-12 — שימוש ב-AI בהוראה | 6 | R054, R097, R098, R099, R100, R226 |
| X-01 — אתיקה, פרטיות, אבטחה ו-dark patterns | 9 | R001, R009, R041, R224, R240, R243, R248, R267, R268 |
| X-02 — עבודה מקצועית, ביקורת ותקשורת | 6 | R002, R050, R232, R282, R283, R284 |
| X-03 — AI literacy למעצבים ועיצוב מוצרי AI | 25 | R001, R054, R224, R225, R226, R227, R228, R229, R230, R231, R232, R233, R234, R235, R236, R237, R238, R239, R240, R241, R242, R243, R244, R253, R254 |
| X-04 — אוריינות טכנולוגית למעצבים | 2 | R245, R291 |
| X-05 — ניהול ידע ומקורות | 6 | R055, R224, R234, R239, R267, R268 |
| X-06 — חשיבה ביקורתית ותיעוד החלטות | 6 | R055, R225, R226, R227, R232, R239 |

אינדקסי S ומועמדי E נשמרים ב-YAML בנפרד ואינם כלולים במספר רשומות R. היסטוריית אצוות נשמרת ב-Git ובתיקיית [reviews](reviews/).
