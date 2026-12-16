# TECH-03 — UI foundation review
2026-12-09 | workstream 09 | proposal; runtime comparison not completed

Inputs: DESIGN-01, D21/D24, TECH-01/02. No change to approved scope. Candidate ranking is provisional and based on documentation, not measured performance.

| Criterion | shadcn/ui | Mantine | Ant Design |
|---|---|---|---|
| RTL | official CLI RTL for new styles; direction provider; logical CSS | DirectionProvider + logical CSS | ConfigProvider direction |
| Theme | semantic CSS variables, source-owned components | MantineProvider, theme and Styles API | ConfigProvider tokens and dark algorithm |
| Maintenance | local source ownership; upstream fixes must be tracked | package upgrades plus wrappers | package upgrades plus wrappers |
| Design flexibility | high, direct component source | high, style selectors/variants | high but enterprise defaults may require more adaptation |
| Figma | third-party resources linked by docs; exact license/parity unknown | no official Figma files per getting started docs | existing familiarity useful, public/authorized kit only; parity unknown |

Official documentation checked:
- https://ui.shadcn.com/docs/rtl and https://ui.shadcn.com/docs/rtl/vite
- https://ui.shadcn.com/docs/changelog/2026-01-rtl and https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default
- https://ui.shadcn.com/docs/theming and https://ui.shadcn.com/docs/figma
- https://mantine.dev/styles/rtl/ and https://mantine.dev/getting-started/
- https://mantine.dev/theming/color-schemes/ and https://mantine.dev/styles/styles-api/
- https://ant.design/components/config-provider and https://ant.design/docs/react/customize-theme/
- https://base-ui.com/react/overview/accessibility and https://base-ui.com/react/utils/direction-provider

Recommend shadcn/ui as leading hypothesis with Base UI (default since July 2026), Mantine as strong fallback, Ant Design as comparison baseline. No final choice. Pin exact versions and style after real install; no assumption of Figma kit availability or accessibility conformance. Do not purchase assets. Distinguish native HTML instructional prose from interactive components.

## Runtime blocker
Local environment: Node v22.16.0, npm 10.9.2. Command `npm view @mantine/core version --fetch-retries=0` returned EAI_AGAIN for registry.npmjs.org. Therefore package installation and full build/browser test could not start locally. This is environmental, not a library failure. All candidate runtime measurements (bundle bytes, keyboard, bidi, 320px, theme, overrides, Figma parity) remain not_checked. No invented measurements.

Alternative: isolated GitHub Actions test branch, read-only permissions, no deployment, public fictional content only. If workflow creation or runner access is denied, record it separately. Before final library adoption verify package lockfiles, build, functional browser cases, accessibility, both themes, responsive reflow, and Figma component mapping. A smoke build alone does not close DESIGN-01.

## Workstream coordination
08 can continue semantic foundations and original illustration work. Avoid irreversible library-specific high-fidelity component work until decision. Proposed token mapping: background/surface/foreground/muted/primary/border/input/ring and feedback roles remain library-independent; shadcn CSS vars, Mantine CSS vars/theme, Ant tokens are adapters. No actual Figma changes.
