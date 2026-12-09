# Release safety — preflight candidate
The current app is a development preview. Its bundle deliberately contains only synthetic fixtures, never imports root content/drafts, and must not be published as a course.
- The release validator accepts only nonempty published catalogs with an exact ID/version approval allowlist; no extra or duplicate approvals; no fixture or draft records. This is a structural check, not proof of content approval or absence of private data inside prose. Human review must verify decision references, source rights and content boundaries.
- The explicit Vite release mode is blocked until a separate release entry, approved content export, data-driven routes, bundle inspection and owner publication approval exist. No release build or deployment configured. Ordinary npm run build produces a development artifact only.
- Never move private assessment keys, evaluator records or learner data into this public repository, even if excluded from site bundles.
- Next: canonical Markdown adapter, full renderer, stable routes, approved-only build input and artifact inspection. Release enablement requires explicit owner approval.
