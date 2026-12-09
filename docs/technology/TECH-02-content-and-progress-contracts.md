# TECH-02 — Proposed content and progress contracts

2026-12-09 | Workstream 09 | **Proposal only — no content migration or schema approval**

Input requirements: approved D17/D22/D23 learning hierarchy and templates; D21 MVP, D24 meaningful recognition, FR-40/41 progress backup, FR-47/48 publication and stable IDs. This proposal specifies interfaces, not educational content or actual scoring rules.

## Content organization

Keep `content/` as the single educational content source, with subdirectories for `modules/`, `glossary/`, `activities/` and `assessments/`; separate `drafts/` from publishable entries. Decide final paths after reconciling existing `content/drafts` and authoring kit. Prefer Markdown/MDX instructional prose with YAML frontmatter (and/or validated JSON/YAML metadata) to avoid a proprietary CMS. Import the approved glossary and questions only after review.

Minimal illustrative frontmatter (FICTITIOUS, not course-approved):

```yaml
id: M01-U02-L01
version: 1
status: draft
type: concept
title: "מה הופך מסך לשימושי?"
module_id: M01
unit_id: M01-U02
locale: he-IL
direction: rtl
classification: core
estimated_minutes: 25
objectives:
  - O01
prerequisites: []
sources: []
```

Treat stable IDs as unique immutable identifiers, versions as explicit content revisions, and status as a publication gate. Only entries that pass schema validation and are explicitly marked `published` may appear publicly. Draft assets must not be bundled into the built public site.

## Assessment safety

The repository is public; any answer shipped client-side is discoverable regardless of minification. Therefore deterministic exercises embedded in a static site can be practice/low-stakes formative checks, **not secret or tamper-proof high-stakes exams**. Human rubric assessments remain outside the site; no inflated automatic competency (CF). Public example solutions are allowed only with intentionally reviewed reveal behavior; do not pretend conditional reveal is secure.

## Local progress model proposal

Separate records for:
- Activity completion: explicit user action, time/version only if essential, idempotent.
- Feedback: pending/requested/received/revision only when truthful; source = self-reported or externally assessed, no fake transmission.
- Competency: separate rubric outcome, assessor provenance, assistance level and version, not auto-inferred from reading.
- Recognition: stable rule ID, source and referenced artifact/activity; deduplicate, never classify completion as mastery.
- Goal: optional, privately stored, editable or skippable; no streak penalty.

Proposed portable export contains a format version, content-manifest version, local progress records, export timestamp and basic integrity structure; import must preview counts/conflicts, reject malformed files and avoid silent replacement. The learner alone is responsible for keeping their local export; browser removal or switching devices may lose unsynced progress. Do not include freeform personal notes or files in the MVP export without a separate privacy review.

## Validation checks before adoption

Stable ID uniqueness; valid parent hierarchy; no dangling references; no published child depending on missing critical parent; link validity; learning objective/rubric mapping; source/license review; correct bidi and accessible image alternatives; draft exclusion; migration fixtures for changed content IDs; retry/import/dedup logic.

## Not implemented

No schema file, app reader, persistence, import/export flow, quiz code, CI or deployment has been created. All interfaces need review by 02/04/05/06/07/08 and approval before code implementation.
