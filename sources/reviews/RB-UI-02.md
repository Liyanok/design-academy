# RB-UI-02 — Components, design systems and Figma: claim review
2026-12-09 | Workstream 01 | targeted | in_review
Complements RB-DS-01 and RB-FIG-01 source intake; no changes to canonical registry. 17 review rows, all existing R identifiers; selected sections only, no empirical study or runtime tests. 
| ID | Inspected source/locator | Scope and limitations |
|---|---|---|
| R023 | [APG button](https://www.w3.org/WAI/ARIA/apg/patterns/button/) About (23–31); [checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/) (23–31); [radio](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) (23,32–41); [switch](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) (22–26); [combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) (23–30); [tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) (23–40) | normative ARIA separate; APG informative pattern guidance, not empirical superiority or conformance. |
| R022 | [WCAG 2.2](https://www.w3.org/TR/2024/REC-WCAG22-20241212/) SC 2.4.7/2.4.11 (946–1003); 2.3.3 (881–888) | AA visible focus and minimum not obscured; 2.3.3 AAA, not AA; exceptions and notes apply. No complete compliance assessment. |
| R189 | [Ant Customize Theme](https://ant.design/docs/react/customize-theme/?locale=en-US) (171–189,350–404), page version 6.7.3 | Seed/Map/Alias derivation, component overrides; not claim about user's library or installed version. |
| R188 | [DTCG format 2025.10](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/) (22–35) | community final report for interchange, not W3C Recommendation or mandated taxonomy. |
| R191 | [PatternFly tokens](https://www.patternfly.org/foundations-and-styles/design-tokens/overview/) (362–375), page 6.7.0 | Palette/Base/Semantic; not equivalent to Ant algorithm. |
| R190 | [Carbon themes](https://www.carbondesignsystem.com/building-blocks/foundations/themes/overview) (43–58) | role/value separation in Carbon; only connected components affected. |
| R192 | [Material 3 theming codelab](https://developer.android.com/codelabs/m3-design-theming) (25–65) | role-based color scheme; not full M3 token spec, tutorial execution not tested. |
| R212 | [Figma component properties](https://help.figma.com/hc/en-us/articles/5579474826519-Explore-component-properties) (106–146) | Boolean visibility, text, swap, variant; consolidation can break prototype connections; Slot not verified here. |
| R213 | [Figma variants](https://help.figma.com/hc/en-us/articles/360056440594-Create-and-use-variants) (200–202) | vendor warning on importing large sets; no measured threshold. |
| R214 | [Figma variables](https://help.figma.com/hc/en-us/articles/14506821864087-Overview-of-variables-collections-and-modes) (75–79,178–213) | collection/mode/styles; mode limit depends on plan, not synchronized to code automatically. |
| R039 | [Figma auto layout](https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma) (142–189) | sizing and min/max; parent hug vs child fill constraints; no browser equivalence. |
| R195 | [Radix composition](https://www.radix-ui.com/primitives/docs/guides/composition) (32–40,76) | React example, changing element can break keyboard/semantics; no coding requirement. |
| R198 | [Carbon component checklist](https://www.carbondesignsystem.com/getting-started/contributing/component-checklist) (22–26,75–80,104–107) | state/behavior/token specification; Carbon-specific definition of done. |
| R196 | [GOV.UK contribution criteria](https://design-system.service.gov.uk/community/contribution-criteria/) (49–61) | usefulness, uniqueness, tested usability; public-sector governance example. |
| R197 | [USWDS lifecycle](https://designsystem.digital.gov/components/lifecycle/) (201–207) | proposal phase; prior source intake for remaining stages, no full lifecycle review here. |
| R199 | [Storybook story](https://storybook.js.org/docs/get-started/whats-a-story/) (136–140) | story renders state; not test by itself; docs v11. |
| R200 | [Storybook a11y tests](https://storybook.js.org/docs/writing-tests/accessibility-testing/) (137–145,463–501) | axe-based automatic checks and CI options; coverage claim not independently verified; manual testing needed. |
R216/R221 plan and library entitlement remain prior source-intake guidance; current account and pricing not tested. Existing prior RB-PD-02 handoff/interaction evidence reused. No copying or external asset redistribution; rights, full text, independent review and version compatibility pending. No Figma changes, library install, new paid tools or actual component tests.
