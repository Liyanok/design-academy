# RB-VERIFY-03 — source checks for R01 and M01
2026-12-14 · Workstream 03 · in_review · [baseline 82eb6a9](https://github.com/Liyanok/design-academy/tree/82eb6a984cbf97ccbac14f66ca20eb7c9125e48c)

## R01 scope and handoff
Retain the [bounded source recommendation](../../docs/handoffs/R01-pilot-source-recommendation.md) for HTML blob 9df8bf1183b278f07bbf82bf0acab2023cbbf569. The [0.3 manifest](../../content/drafts/M01-U02/delivery-candidate-v03.md) records original authorship by 05/06 of five figures and three practice mockups. Those files and the lesson HTML are unchanged since e42e458. Prior rights assessment applies only to links and original explanations. Authorship is documented by the creators, without independent provenance certification.

- QA-0029 reproduced. Corrected only the truncated L03 reference to 840e37fa044058b3804e49fae937b3f38b256026. Compared the ten manifest rows with Git tree objects, mapping unit README to the unit root. Original freeze e42e458 moved from 9/10 to 10/10 matches after documentation correction. No learner content changed. 10 to confirm closure independently.
- Current baseline moved from 8/10 to 9/10. The remaining difference is intentional. [Assessment](../../docs/assessment-pilot.md) v0.4 blob 490f6e778c017cdfae90fb8abf8dfb0f0da7d094 supersedes v0.3 f6429a640bb790161e071a4424aef09bf123d2f4. Preserve the historical reference. 05/06 to reconcile the new assessment when freezing the next integrated candidate. QA-0030 stays with 05/10.
- Extracted eight distinct HTTPS destinations from HTML hrefs. Each matched one [registry](../registry.md) entry ignoring a terminal slash. Local workstation GET returned 200 and the expected page title for all eight. No target-network identity established. R010 covers moderated observation. R165 stays internal for the definition. The [draft shortlist](../learner-resource-map.yaml) is an earlier planning snapshot, not the delivery list.

| Lesson | Optional pages checked | Target network |
|---|---|---|
| L01 | R134 learning user needs, R133 discovery, R045 understand users | not_checked |
| L02 | R134 learning user needs, R135 problem statements, R012 innovation framework | not_checked |
| L03 | R003 UX, R010 moderated testing, R004 heuristics | not_checked |

For P01, use the final blob on the learner network. Confirm the intended article opens for each ID, once for repeated R134. Record date, role, blob and result per ID without device or personal details. Apply the [R01 human sample](../../docs/handoffs/R01-pilot-source-recommendation.md#rights-and-approval) and recheck changed files with 01/05/10. No P01 pass or delivery authorization.

## Registry 0.21
The prior DNS obstacle was resolved by checking out main separately. Ran the [validator](../../scripts/validate-source-registry.py) with temporary Python 3.12.10 and PyYAML 6.0.3. Original checks passed on 0.20. Extended checks passed on 0.21 for 301 records, all 97 reciprocal clusters, 52 distinct aliases and references across 36 mapped units. Compared nine displayed fields plus ID on all 301 Markdown rows. Six in-memory fault injections were rejected as expected (duplicate YAML key, inconsistent index IDs, altered index title, duplicate alias, unknown learner source, duplicate unit). This checks structure. It does not establish professional validity or complete coverage.

### R298 follow-up for 01
Searched by exact title and DOI 10.1038/s41598-025-09358-4. Browser challenges and an unsuccessful Europe PMC request were inconclusive. Direct [PMC HTML](https://pmc.ncbi.nlm.nih.gov/articles/PMC12271330/) returned the article. Checked participant sections, selected results around Fig. 5, discussion around Fig. 11, limitations and rights. Two simulated experiments recruited 15 and 25 different participants respectively. Action cues benefited some measures. Tracking showed no significant cue effect in Experiment 1. A reminder of the previous action did not reliably confer the same benefit. Small samples and unresolved display duration limit transfer. This supports the narrow scope of [CL-CX-12-004](../../knowledge/evidence/RB-CX-KM-02.md). No general timing, AI or product prescription. One study across mirrors. PMC displays CC BY-NC-ND 4.0. Retain link-only handling, mentor scope and existing AI restrictions. Selected sections only, screened/in_review.

## Existing M01 shortlist for 01/02/05
Checked selected sections against the [curriculum](../../docs/curriculum-detail.md) and existing R IDs. No new lesson, reading requirement, cost or approval. Use original Hebrew explanations and links only.

| Unit | Evidence and application | Boundary |
|---|---|---|
| U01 | R284 collaboration guidance and R003 UX/UI distinction support asking who contributes to an interactive task. R204 course overview identifies introductory Figma resources. | UK roles are examples. Check actual file access separately. No assumed entitlement or graded diagnostic. |
| U03 | R205 toolbar and left sidebar for shapes, text, pages and layers. R206 top-level and nested frames and frame tool. R208 export settings for selected layers. | Inspect the editable frame and named layers before export. A static image alone cannot establish editability. UI in the learner account untested. |
| U04 | R005 definition of mental models, R048 signifiers and R004 visibility of status support separating visible cues from a predicted user response. R292 target amplitude and width informs pointing tasks. [R249 author PDF, abstract](https://perso.telecom-paristech.fr/rioul/publis/202001liugoririoulbeaudouinlafonguiard.pdf) questions broad transfer of choice-reaction findings. | Avoid fixed option counts or universal target sizes. R109 PubMed challenged. Indexed [PMC review](https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144/) excerpts identify proximity and similarity as grouping cues. Test perceived grouping in context. |

Knowledge & Evidence Management v0.1.1 consulted as draft guidance only. No Skill activation, full rights audit, private assessment access, human review or release.
