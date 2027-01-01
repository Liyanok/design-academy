# QA-R17 — M03 independent pedagogical review

2027-01-01 · workstream 15 · complete_for_scope; conditional integration, no release.

## Scope and revisions

Read all 12 learner lesson bodies, 4 unit introductions and glossaries, 12 original teaching figures (markup/CSS) and learner HTML projections on the exact current draft heads in CONTENT-M03 (including the 05/06 practice-only corrections):

| Unit | PR | Exact head | Lesson progression |
|---|---|---|---|
| U01 | [#17](https://github.com/Liyanok/design-academy/pull/17) | be6b237f86be0f09e185443fc4e9cb2bf32393fb | action/navigation → selection/input → reusable components and states |
| U02 | [#15](https://github.com/Liyanok/design-academy/pull/15) | 8392ebe04994f5cfe099ccdfbdf5329a17184813 | labels/format → validation/dependency → failure/recovery/cancel |
| U03 | [#16](https://github.com/Liyanok/design-academy/pull/16) | bfbd07d7c78d3f39979f8b2358607bd8ad7f49ae | navigation → overlays → feedback and short prototype |
| U04 | [#14](https://github.com/Liyanok/design-academy/pull/14) | e562c81838565e7a1210a935009bde8976172d6b | POUR/semantics → keyboard/targets → RTL/reflow |

Basis: [CONTENT-M03](../../handoffs/CONTENT-M03-integrated-candidates.md), [SRC-M03](../../handoffs/SRC-M03-integrated-learning-route.md) exact b0dd367, D27/D29/LEARN-M01, QA-R11 pilot lessons and [QA-R15](QA-R15-M02-pedagogical.md) accepted M02 deltas, [RB-AX-01](../../../sources/reviews/RB-AX-01.md) for the previously verified SC 2.4.11 claim, current PROJECT_STATUS and AI-EFF-01. Beginner who completed M01/M02, not assumed independently proficient. 06 already verified M03-F1/F2, as recorded in ASSESS-M03/status; no practice assessment, feedback calibration or duplicated tests. Author 66 static assertions and scoped 05 correction evidence reused, not replayed. No new source research, external content/replay/CC checks, decision changes or reopening M01/M02.

## Retained progress / lesson coverage

12/12 lesson links have named topics in the actual unit nav and entry README; 12/12 include explicit learning aim, bounded external source/locators, a local substitute, labelled common application bridge and next activity. End-of-lesson transition sentences and recommended unlocked prerequisites visible. All 12 figures appear identically in generated HTML. This adopts QA-0042 and much of QA-0041 in advance; verify specific shared-content residual below rather than assuming a heading proves the route. The approachable community-service context and progressive goals are preserved. No broad rewrite warranted.

| Lesson | Independent scope result |
|---|---|
| U01 L01 | concrete action and destination examples; QA-0046 shared definition |
| U01 L02 | clear selection matrix; QA-0046 common switch boundary |
| U01 L03 | nested component/variant sequence with same-variant source updates and override; visual states explicitly not runtime behavior; actual editor not_checked |
| U02 L01 | persistent labels vs entered text, consistent terminology; QA-0047 format example |
| U02 L02 | dependent field rules, hidden value submission, correction timing; no material new gap apart from QA-0046 shared rule |
| U02 L03 | error vs service failure, confirmed success and unsaved exit; no new material gap |
| U03 L01 | navigation vs tabs/menus, current vs focus; no new material gap |
| U03 L02 | duty to specify opening/closing/keyboard and background independently from appearance; no new material gap |
| U03 L03 | good five-state prose and guided Figma connections; QA-0048 state illustration |
| U04 L01 | separates visual evidence/spec/runtime/AT, locally correct contrast figures (independent calculation 1.7066 and 14.2552 rounded); QA-0046 common project target |
| U04 L02 | static numbered focus/target illustration clearly labeled; local keyboard demo native label/input/button/status and link present in projection, not executed; QA-0049 precise WCAG claim |
| U04 L03 | explicit 320/256 CSS px and exceptions vs Figma layout test; actual/expected/not_checked categories; QA-0046 and QA-0050 |

Overall separation of visual design, requested implementation behavior and actual tested conformance is strong: U01 state drawings ≠ live keyboard/disabled; U03 overlays and prototype ≠ runtime; U04 Figma/contrast/markup ≠ full WCAG accepted. Actual keyboard/AT/native zoom/browser/editor/target/learner evidence still outside this source review.

## Five material residuals (3 P1 / 2 P2)

### QA-0046 — P1: common bridge still excludes local-only required distinctions

The route text is corrected in every README and lesson, but selection still lets an external-route learner miss concepts explicitly required by SRC-M03. Confirmed local placement, not a claim about every live page's entire contents:
- U01 L01 lines 9–32: selected R180 segments are Button text/primary-secondary/warning, mapped scope text/warning only; fundamental button vs link definition and semantics appear only in local alternative L17. Move the concise distinction to the common bridge.
- U01 L02 lines 9–28: four selected source pages cover radio/checkbox/select/input; switch is explicitly a local comparison in SRC-M03 and appears only L24 under the alternative. Add one common sentence about switch vs checkbox without new component requirement.
- U02 L02 lines 17–29: common text defines hidden fields not blocking and conditions, but the local-only rule about retained hidden values not being submitted and restoration/clear decision is central to the lesson's explicit outcome. Source map selected conditional revealing and recovery, not a guarantee of this product decision. Mark the rule common, without inventing persistence.
- U04 L01 L17: WCAG 2.2 AA is the project target, not a certification; selected general WAI principles cannot specify this project policy. Move this short sentence to common bridge (keep source-specific POUR/alt substitute as appropriate).
- U04 L03 L17–19: source selection covers document/inline bidi and reflow; icon mirroring by meaning (navigation arrow vs logo/info/media) is explicitly local guidance in the map, only in the alternative. Make it common.

Acceptance: a learner following only the selected external segments + common bridge encounters these distinctions; keep current route, sources, examples and goals. No additional assigned reading. Verify source and projected headings/paragraphs only.

### QA-0047 — P2: U02 L01 successful format example contradicts its own hint

U02 L01 L17–25 and `illustrations.html#example-1` in U02: text shows date example 21.01.2027, good figure's helper repeats it but entered value is 21.01.27 (two-digit year, same as bad comparator). The corrected panel teaches format before input yet depicts a different format without explaining equivalence. Learner cannot determine if the shown entry is valid or how the prompt constrains it. Use same 21.01.2027 value in both panels (preferred, holds data constant), or explicitly explain two formats accepted if that is the fictional product rule. No universal date-format rule. Also clarify U02 L02 L17 “זמינות לאחר בקשת שמירה מאושרת” as availability checked during save request before confirmed success, to avoid suggesting validation after successful save. Acceptance: visible example/hint and rule agree; availability check precedes success.

### QA-0048 — P1: U03 L03 state figure contradicts recovery sequence

U03 L03 L19–29 describes empty without data vs no filtered results, and failure → Retry → Loading. `illustrations.html#example-3` has one combined empty card: current filter צילום, no results, then “בלי מסנן: אין פעילויות עדיין” inside same screen. These are mutually distinct states; absence of matches does not imply no data. Also the steps DOM order is טעינה, ←, נסה שוב, ←, כשל; flex row in RTL places loading at right and failure at left, arrows point left from loading toward failure. Caption correctly says Retry returns to loading; diagram points the other way. Correction: show distinct no-data and filtered-no-results cards with relevant actions, and unambiguous labelled failure → retry → loading flow in actual RTL visual order (rightmost failure, arrows leftward, then retry/loading). No need to add prototype task. Acceptance: one cause/message/action per empty state; arrows interpreted in RTL match stated recovery logic and same source/projection. 10 targeted render.

### QA-0049 — P1: U04 L02 conflates visible focus with focus not obscured

U04 L02 L17 attributes “Focus ניכר ואינו מוסתר כולו” to SC 2.4.11 AA. Previously verified repository [RB-AX-01](../../../sources/reviews/RB-AX-01.md) states 2.4.11 requires the **focused component** not be entirely obscured. The visible keyboard focus indicator and whether focused component is entirely hidden by author-created content are distinct requirements (2.4.7 and 2.4.11 respectively, already referenced in SRC-M03). Correction in common text: keyboard focus must be visible (2.4.7); the component receiving keyboard focus must not be entirely hidden by author-created content (2.4.11 AA). The latter is not a claim of full visibility or compliance. Keep actual keyboard demo scope; no new WCAG research. Acceptance: both checks correctly distinguished; visual focus state not proof of either in final implementation.

### QA-0050 — P2: U04 L03 RTL/reflow comparison does not show the stated action loss/recovery

U04 L03 L3 starts with save control lost at narrow width; `illustrations.html#example-3` shows only Back in bad AND corrected cards. Bad card contains reversed manually authored string and clipped long text (caption discloses intentional reversal), corrected cards add email/field not present in bad. No explicit equal narrow width is set: grid is responsive with two columns, then one at <=650px; it does not establish a fixed-width reflow comparison. Learner cannot inspect whether Save survived or isolate the effect from changing data. Correction: show the same fictional data, label and Save/Back actions at a shared declared narrow example width, make the failure and correction visibly comparable (e.g. clipped/offscreen save in bad, visible wrap/stack in corrected); optionally separate the bidi symptom sketch from reflow if clearer. Keep caption explicit that schematic controlled layout is not actual product WCAG conformance; do not manually reverse characters as a fix. Acceptance: same underlying meaning and actions, equal stated width, actual affected control visible in corrected RTL/LTR; 10 checks real narrow reflow separately.

## Disposition and handoff

05: targeted edits QA-0046–0050 in exact affected unit branches and regenerate projections; preserve 12 lessons, selected sources, approved 35h 10/17/8, CF4/4/3/3–4 and 06's verified F1/F2. 15 checks only changed material. 10 handles actual affected figure layout, native keyboard demo/status/link, RTL/reflow and Figma editor if authorized, using prior evidence and no external video replay. 00 authorizes 09 isolated integration after deltas verified; P2 fixes small enough to include in same delta or explicitly disposition with 00. No pedagogical redesign or new skill recommended. 11 actual human comprehension separate.

No content edits, merges, publication, new gate or claims of learner outcomes. AI-EFF-01: exact source readback, source map and prior QA reused, author assertions not replayed, no duplicated practice review; usage metrics not_available.


## 2027-01-01 — independent targeted verification (15)

2027-01-01 — 15 targeted verification: QA-0046–0050 PASS in source/projection scope on CONTENT-M03 exact #17 115516a4, #15 1b108c97, #16 8f3b996c, #14 278ce7b6. Reused 05's 37 static delta checks; independently inspected affected learner HTML: common button/link, switch, hidden-value rule, WCAG target and meaning-based mirroring; matching date and pre-success availability; distinct empty states and RTL failure/retry/loading markup; distinct SC 2.4.7/2.4.11; three 220 CSS px panels with equivalent content/actions and clipping/wrapping rules. No remaining pedagogical blocker to authorized isolated integration. Actual rendered geometry/arrows, keyboard, editor, AT and learner outcomes not_checked; 10 retains technical scope. 06 F1/F2 evidence retained per 05 unchanged practice evidence. No repeated original review, research, merge or publication.
