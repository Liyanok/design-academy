# TECH-17 — Shared component catalog, maintenance and pilot QA preparation
2026-12-10 | Workstream 09 → 08/10 | development candidate

## Verified previous result
Run 48595204442 (ae7ca94): build passed, Chromium 107 tests passed (Firefox diagnostic skipped), WebKit 34/34, Firefox 22/34. Content bundle and recovery regressions passed in Chromium. Firefox regional diagnostic passed plain lesson→practice navigation and six regional scans (header, contextual nav, breadcrumb, lesson content, prose, next nav); main region scan crashed. This does not establish the cause or a full accessibility pass. Performance passed: home median FCP/observed LCP/ready 1408/2424/1904 ms, lesson 1428/2280/2787 ms, encoded JS on home 138081 bytes. No new deployment.

## Shared components and maintenance
Expanded /#/components with real ActivityStatus states (six), LearningNotice tones (four, non-announcing static examples), CompletionMeter (zero/partial/full/unknown/no available), LearningCard and ActionLink, and original light/dark brand lockups and three decorative illustrations. No learner data mutation and no new functional design decisions. Existing interactive primitive examples retained; scoped previous assertions to their original regions now that additional examples exist. Added gallery reflow, axe, state and link tests. Updated site/README.md (commands, file map, workflow, safe rollback, content approval boundary, cloud ownership); corrected stale release wording distinguishing authorized development deploy from blocked official course. Original design assets and tokens unchanged. Added separate Firefox rule-family diagnostic (not a replacement for full matrix).
Current source a4a2f85; validation pending. DESIGN-03 still latest at review; final visual review open.

## Candidate pilot integration QA plan (not run, not a new pedagogical gate)
Use exact approved learner export only, after independent source/asset/rights review and owner authorization for learner delivery. Test in isolated development candidate first; never place evaluator keys or personal data in public repo. Follow existing P01–P05, QA findings and LEARN-01; no claim these are closed.
| ID | Scenario | Expected evidence |
|---|---|---|
| PI-01 | Export integrity | exact manifest version/hash, all public slots and asset hashes, no unreviewed changes or external assessment payload |
| PI-02 | Planned vs available | all 12 pilot slots accurately distinguished; 300 planned minutes; only explicitly available activities counted under existing plan |
| PI-03 | First entry and resume | clear start, next eligible activity, optional navigation, previous local report restored; no fabricated progress |
| PI-04 | Reading and illustration | actual Hebrew/English content, RTL hierarchy, figures/captions/descriptions, missing asset recovery |
| PI-05 | Practice and formative | learner-visible criteria/feedback correct and separated from mentor evaluation; external slots not exposed as public tests |
| PI-06 | Source and glossary | exact approved link targets, availability check, topic/lesson association, focus and scroll return |
| PI-07 | Progress and recovery | explicit version-bound completion, backup/reset, invalid or newer-format recovery; no automatic competence or recognition |
| PI-08 | Browser and accessibility | current Chromium/Firefox/WebKit gates plus human screen-reader, native zoom, real device, visual review |
| PI-09 | Performance and deployment | candidate cold-load samples, bundle budget and public artifact inspection; no private materials, all gates passed |
| PI-10 | Independent readiness | 10 review, 08 visual sign-off, 05/06 content/assessment handoff, owner release decision per existing plan |
All PI checks NOT RUN against real material. Synthetic test success does not count as passing pilot. Cloud experiment remains with 12, no implementation overlap.
