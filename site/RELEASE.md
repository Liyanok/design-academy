# Release safety — preflight candidate
The current app is a development preview. Its bundle deliberately contains only synthetic fixtures, never imports root content/drafts, and must not be published as a course.
- The release validator accepts only nonempty published catalogs with an exact ID/version approval allowlist; no extra or duplicate approvals; no fixture or draft records. This is a structural check, not proof of content approval or absence of private data inside prose. Human review must verify decision references, source rights and content boundaries.
- The explicit Vite release mode is blocked until a separate release entry, approved content export, data-driven routes, bundle inspection and owner publication approval exist. No official course release build or deployment is configured. Ordinary npm run build produces a development artifact only, published to the owner-authorized live development site after checks.
- Never move private assessment keys, evaluator records or learner data into this public repository, even if excluded from site bundles.
- Next: canonical Markdown adapter, full renderer, stable routes, approved-only build input and artifact inspection. Release enablement requires explicit owner approval.

## Pilot readiness (2026-12-10)
The LEARN-01 planning metadata and pure three-lesson adapter are tested, not imported by the runtime. Their proposed published-path and exact field checks are necessary but not sufficient; no approval string proves source review. Actual approved Markdown export, hashes, parent catalog, practice/glossary, private assessment boundaries, real routing and independently reviewed bundle remain pending. P01–P05 remain open per QA-R08. Font candidate is pinned and local, license copied on npm run build; verified trial and current integration tracked in TECH-08. No official course release authorization.

## Live development brand candidate
The owner-authorized development deployment continues after passing checks; the official course release remains blocked. DESIGN-03 original display assets are copied unchanged, verified by SHA-256 tests and browser decode. The master remains on the design asset branch. Header and decorative placement remain review candidates, not a final design approval. See TECH-12.
