# QA-R15 — M02 independent pedagogical cold-read

Date: 2026-12-31 · Workstream 15 · complete_for_scope; conditional integration, not release.
 
## Scope and evidence

Reviewed the actual twelve learner lesson Markdown files, four unit introductions, glossaries, original illustration HTML/CSS/JS and unit-review HTML projections at these exact draft heads (all four from CONTENT-M02):

| Unit | PR | Exact SHA | Pedagogical sequence |
|---|---|---|---|
| U01 | [#9](https://github.com/Liyanok/design-academy/pull/9) | `6dac011d073d751464927dd2764e16cb8f1ce3aa` | hierarchy → grids and alignment → padding/gap |
| U02 | [#8](https://github.com/Liyanok/design-academy/pull/8) | `03149233c757f79668cf96cc1644a29faac95f68` | typography → color/contrast → visual language |
| U03 | [#11](https://github.com/Liyanok/design-academy/pull/11) | `62698b316e40559578c7013e2049271ffd8f63fb` | Auto Layout/nesting → sizing/constraints → width and long content |
| U04 | [#12](https://github.com/Liyanok/design-academy/pull/12) | `9b4983537f153e2b0d8ac066f288dcd16d63b454` | observe/infer → reconstruct/revise → transfer |

Used [CONTENT-M02](../../handoffs/CONTENT-M02-integrated-candidates.md), [SRC-M02](../../handoffs/SRC-M02-integrated-learning-route.md), [LEARN-M01](../../handoffs/LEARN-M01-integrated-source-method.md), [QA-R11](QA-R11.md), [QA-R13](QA-R13.md), public-safe [pilot retrospective](../../handoffs/MEASURE-01-pilot-protocol.md), [ASSESS-M02](../../handoffs/ASSESS-M02-integrated-practice-review.md) and AI-EFF-01. Cold-read perspective: M01 graduate, still beginner in UX/UI and Figma; can recognize previously introduced Frame/Layer, no assumption of independent mastery.

Read both source and learner projection; visual findings below are confirmed structural CSS/markup contradictions, not screenshots or independent browser execution. Reviewed source integration at selected segment/bridge level against existing source map, not re-research of live source contents. No external playback/CC attempts. Author's 328 static assertions and 57 logic/VM/mock-DOM checks retained within their actual scope, not re-run or treated as browser/learner evidence. Assessment/practice evidence and F1–F4 belong to 06; no re-calibration or duplicate practice review. No personal records, raw pilot data, new sources or approved decision changes.

## Material findings

### QA-0041 — P1: alternative vs common teaching blocks

Confirmed in all four README route instructions (U01/U02 lines 9–13; U03/U04 lines 9–13); concrete missing-route risk in:
- [U02 L03 lines 9–21](https://github.com/Liyanok/design-academy/blob/03149233c757f79668cf96cc1644a29faac95f68/content/drafts/M02-U02/learner/M02-U02-L03.md#L9-L21): the selected Carbon segment is Size, Color, Alignment only. The heading “החלופה בעברית וגשר לשפה מלאה” encloses the essential imagery/crop, corner radius, border/layer and icon-role guidance. External route is not a substitute for these concepts.
- [U03 L03 lines 9–20](https://github.com/Liyanok/design-academy/blob/62698b316e40559578c7013e2049271ffd8f63fb/content/drafts/M02-U03/learner/M02-U03-L03.md#L9-L20): source selection emphasizes resize/min/max, but the only local explicit Wrap, Overflow, Clip content and Breakpoint explanations sit under the optional-looking alternative heading, before a question that depends on them.
- [U04 L01 lines 9–30](https://github.com/Liyanok/design-academy/blob/9b4983537f153e2b0d8ac066f288dcd16d63b454/content/drafts/M02-U04/learner/M02-U04-L01.md#L9-L30): source vs fixture is a choice of observation object, not a choice of method. The observation/hypothesis/evidence/uncertainty method table is called the Hebrew alternative. [L02 lines 9–24](https://github.com/Liyanok/design-academy/blob/9b4983537f153e2b0d8ac066f288dcd16d63b454/content/drafts/M02-U04/learner/M02-U04-L02.md#L9-L24) similarly labels common precision criteria as alternative, although the external route only returns to the same object.
 
Impact: a learner obeying the choice instruction can skip approved concepts and reach the application without the method. Actual skipping or comprehension is not measured. Correction: distinguish optional source-equivalent segment from a visibly required common bridge. In U04, say choose one object for L01–02, then read the common method/criteria regardless of object. In U02/U03, retain the selected segment but place concepts not covered by it under “לשני המסלולים”; no new source or duplicate reading. Update README route sentence consistently. Acceptance: tracing either permitted route reaches every approved concept, common explanation and next activity; each optional heading encloses only substitutable content. Recheck affected projection and labels.

### QA-0042 — P2: no visible conceptual route at unit entry

All four learner README pages, lines 9–11, use numbered generic lesson links (“שיעור ראשון”/“שיעור 1”, etc.), with outcome only at unit level. The files have clear actual titles and each lesson has a purpose, but the route itself does not communicate which concepts come next or how they connect. This is a concrete recurrence risk for the pilot finding concerning orientation and identifying core ideas, not evidence the M02 learner actually struggled. Correction: use the existing lesson titles or their concise concept labels in route links, retain practice links; one concise connection from each lesson to the next when not already evident. No new learning steps. Acceptance: the unit entry alone makes the three-topic order visible; 09 preserves this in integrated navigation; no redundant long summaries.

### QA-0043 — P2: U01 L03 spacing illustration changes the spacing it teaches

[U01 L03](https://github.com/Liyanok/design-academy/blob/6dac011d073d751464927dd2764e16cb8f1ce3aa/content/drafts/M02-U01/learner/M02-U01-L03.md#L21-L31), [illustrations.html#padding](https://github.com/Liyanok/design-academy/blob/6dac011d073d751464927dd2764e16cb8f1ce3aa/content/drafts/M02-U01/illustrations.html). The annotated card uses flex-column with padding 20px and gap 12px. The “Padding” label is a flex child and the orange `.gap-band` labeled “Gap — בין אחים” is itself an additional flex child between title and date; actual 12px gaps also surround that colored element. The caption acknowledges a schematic, but the visible annotation represents an item rather than the distance between siblings. For a first-time Figma learner this obscures which space Gap changes; the written concept is otherwise correct. Correction: use non-flow overlay/brackets/arrows or external labels; show actual empty inter-child distance and internal edge-to-child distance; retain original card content and distinct outside Margin. Acceptance: same number and order of real card children with/without annotation; label matches actual inter-child separation and edge space in projection. 
 
### QA-0044 — P1: U03 L02 nested Frame construction misses the move

[U03 L02 lines 24–30](https://github.com/Liyanok/design-academy/blob/62698b316e40559578c7013e2049271ffd8f63fb/content/drafts/M02-U03/learner/M02-U03-L02.md#L24-L30): step 2 puts square and heading directly in the horizontal parent; step 3 says add a vertical content Frame with heading and information line. It never explicitly instructs moving the existing heading into the new frame, so literal execution can leave a duplicate or third direct child. The illustration presents a square + content frame. Correction: add the info line, select existing heading and line, create vertical Auto Layout (method introduced L01), place content frame inside horizontal parent if needed, confirm in Layers it has exactly two direct children (square and content frame), then apply Fill/Hug. Acceptance: literal sequence from empty frame yields this same hierarchy, heading appears once, and content frame can receive Fill; targeted actual editor confirmation under 10 if available before hands-on. Do not duplicate 06's independent resizing F3.

### QA-0045 — P1: U04 measurement overlay changes the underlying geometry

[U04 L01 lines 17–28](https://github.com/Liyanok/design-academy/blob/9b4983537f153e2b0d8ac066f288dcd16d63b454/content/drafts/M02-U04/learner/M02-U04-L01.md#L17-L28), [L02 lines 7–29](https://github.com/Liyanok/design-academy/blob/9b4983537f153e2b0d8ac066f288dcd16d63b454/content/drafts/M02-U04/learner/M02-U04-L02.md#L7-L29), `content/drafts/M02-U04/illustrations.html#analysis` and `#reconstruction` (also present in unit-review). In the original mock, heading and time/place start at the same inline edge. The purported annotated copy wraps time/place in `.overlay { border-inline-start:2px dashed; padding-inline-start:10px }` — shifting them 12px relative to heading. The inserted flow element `.measure-line` changes vertical arrangement of the action. The repaired reconstruction also uses `.overlay`. This conflicts with the method table's shared edge observation and claim that the guide supports observation; it displaces the evidence rather than measuring it. Correction: preserve the geometry of the original/after card, add guides with non-flow overlay/outline or separate annotation layer; measure actual edges and distances, not an artificial border. Acceptance: at equal widths the original and annotated copy have identical content bounding positions/sizes; repaired version exhibits the alignment claimed in caption. 10 checks the two affected renders. No change to authorized observation object or exercise.

## Coverage (12/12 lessons)

| Lesson | Retained evidence / action |
|---|---|
| U01 L01 | Concrete hierarchy comparison, source focus and common application bridge; no new material gap. |
| U01 L02 | Focused grid/alignment sources, local definitions, optical vs geometric bridge; no new material gap. |
| U01 L03 | Three distances differentiated in prose and guided Figma; QA-0043 figure. |
| U02 L01 | Type role/scale and Hebrew-specific bridge; no new material gap. |
| U02 L02 | Semantic vs decorative color, contrast validation and local alternatives; no new material gap. |
| U02 L03 | Wider visual vocabulary beyond icon source; QA-0041. |
| U03 L01 | Direction and nesting precede sizing; shared guided card; no new material gap. |
| U03 L02 | Separates Auto Layout sizing and ordinary Constraints; QA-0044. |
| U03 L03 | Width/long-content progression and local simulation; QA-0041. At narrow viewport the mock's max-width can constrain requested A/B widths; caption already acknowledges available space. Actual comparison at integrated viewport is a targeted 10 check, not a newly confirmed blocker. |
| U04 L01 | Authorized choice, observation and inference separation; QA-0041/0045. |
| U04 L02 | Reconstruction as checking relationships, not brand copying; QA-0041/0045. |
| U04 L03 | Transfer to new purpose rather than imitation; no new material gap. |
 
Unit entry navigation QA-0042 affects all four. All twelve have explicit desired outcome, contextual example/figure link and onward step or takeaway; preserve existing sequence, examples, Hebrew alternatives, core outcomes, 45h 11/25/9 and CF4 target. No general rewrite or new skill proposed.

## Disposition and owner routing

- 3 P1 / 2 P2, source-level confirmed or improvement as specified. P1 are required targeted corrections before learner-ready integration acceptance; P2 are small material readiness improvements, implement in same delta or explicitly disposition with 00 (not a claim of independent release approval).
- 05: fix QA-0041–0045 together with 06's distinct ASSESS-M02 F1–F4, update affected generated review projections, pin new heads and evidence. 15 rechecks only changed headings, route labels, step sequence and figure geometry. 06 owns its independent delta. 03/04 keep prior source/map and approved method; no new research.
- 10: targeted exact integrated/runtime QA for affected figures, responsive preview and RTL/Figma/editor instructions. Actual browser/Figma/target device/AT not_checked here. External playback/CC not a blocker under owner decision; do not retry. 11: if possible, private newcomer paraphrase of lesson sequence and concept choices; do not infer comprehension or CF4 from authored text or static checks.
- 00 reconcile and authorize 09 isolated integration when deltas are evidenced. No merge, publication, site change or gate decision by 15. No learner content modified in this review. Existing M01 dispositions untouched.
- Actual human reading, learning effect and time remain unmeasured. These are expert-review observations, not empirical learner findings. AI-EFF-01: reused exact source selection/author tests/06 evidence, reviewed actual lesson text and targeted markup only; no repeated research/video/calibration, usage metrics unavailable.
