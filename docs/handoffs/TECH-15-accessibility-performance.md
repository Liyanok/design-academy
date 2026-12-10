# TECH-15 — Accessibility, browser compatibility and performance
2026-12-10 | Workstream 09 → 08/10 | development only
Baseline: 6a8a0eb4635e4c5e7687340089a16d605af279b2, run 48563113339 verified 67/67 and deploy. Downloaded artifact 16414415117 and inspected actual dist bytes. DESIGN-03 remains latest design handoff; no new 08 visual sign-off. 
## Accessibility and compatibility
Added focused browser-accessibility suite: 8 representative routes × 2 widths (320/1440) × 2 themes in each Chromium, Firefox, WebKit; axe WCAG 2.0/2.1 A/AA tags, RTL, reflow and page errors. Keyboard skip link, local menu Escape/focus return, reset dialog initial focus and cancellation preserving data. 640 CSS-pixel layout and CSS root 200% text resize tests are proxies, not native browser zoom. CSS wrapping and sizing refinements, forced-colors focus/status outlines; no new functional palette. Full existing suite remains Chromium. Focused engines are Playwright desktop emulations, not validation on real iOS/Android or Safari browser product; screen-reader/manual zoom and contrast audit remain independent QA.
## Performance
Deferred Markdown + structured content rendering into LessonReading module; Suspense loading message, keyed error recovery/reload with no progress write. New regressions verify home does not fetch reader, direct lesson reload and failed chunk recovery. Original image/font bytes unchanged. Initial candidate build (21a69b0, cancelled CI 48590322124 artifact 16424608682) downloaded and measured:
| metric | baseline | candidate |
|---|---:|---:|
| main JS raw bytes | 602904 | 437639 |
| main JS gzip-9 bytes | 187053 | 137765 |
| lazy reader gzip-9 bytes | — | 49773 |
| full dist raw bytes | 1010898 | 1014166 |
Main compressed JS reduced 26.35%; full distribution slightly larger. No baseline load timing measured. Candidate script measures 3 cold samples each home and lesson in Chromium at 390×844, latency 150ms, down 1.6 Mbps, up .75 Mbps, CPU 4× slowdown on local gzip server. Logs median FCP, observed LCP, ready time and encoded transfer size; times diagnostic, not field Core Web Vitals. Home JS budget 170000 encoded bytes, no remote requests, no reader on home. 
Current head 35192f3b7f554f9326380e9a151be3847e379873; run 48590728077 in progress. Previous 21a69b0 check cancelled by newer commit during tests; successful build only, no browser test claim. No deployment of candidate until passing checks. No new dependency or service, no actual content, no official release. TECH-15 and site/PERFORMANCE.md describe reproducible approach.

## First expanded test result
Run 48590728077: build and release-block check passed; Chromium 72/72 passed (including 32 automated accessibility route/width/theme scans, 200% text proxy, lazy reader load/failure recovery). Focused Firefox keyboard and text-resize tests passed; repeated axe scan test failed due to `frame.evaluate: Page crashed` (no WCAG violation output). WebKit and performance were skipped by sequential job. Commit 5285de8 preserves all matrix cases but creates a fresh browser context/page per case; logs browser/width/theme/path before scan. Independent Firefox/WebKit/performance steps execute after earlier test failure if browser install succeeded, preserving each output directory and gating deployment on overall success. New run 48591687651 pending. No assertion relaxation or ignored browser failure.
