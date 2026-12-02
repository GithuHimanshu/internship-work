# Style lock — Forme gym operations

Established: 2026-11-28. Source: user-requested brand redesign, existing product screens, generated palette, and current fitness references.

## Palette
- Background: `#fff6f3` (warm paper page canvas).
- Surface: `#ffffff` (workspace sheet and elevated content).
- Primary: `#926651` (clay action and emphasis).
- Accent: `#42778c` (muted blue for secondary interaction and data).
- Secondary: `#ecdad2` (warm surface tint).
- Border: `#e5dcd7` (decorative hairlines).
- Text primary: `#221814` (16.32:1 vs background; WCAG AA).
- Text muted: `#65564f` (6.58:1 vs background; WCAG AA).
- Button label: white (4.95:1 vs Primary; WCAG AA).
- Dark mode: not needed; single light mode only.
- Palette: generated with `generate_palette.py --mood elegant --mode light`, seed `610156774`; roles retained as generated. Additional page link `#76533f` is 6.41:1 on background; dark role text `#513b30` is 7.69:1 on secondary; success status `#356b55` is 5.83:1 on background.

## Color contract
Verified with `check_contrast.py --matrix text=#221814 bg=#fff6f3 surface=#ffffff primary=#926651 accent=#42778c border=#e5dcd7 on-primary=#ffffff`.
- Text-safe: text/surface, text/on-primary, text/bg, text/border, surface/primary, primary/on-primary, surface/accent, accent/on-primary, bg/primary, bg/accent.
- UI-safe: primary/border, accent/border, text/accent, text/primary.
- Decorative only: surface/border, border/on-primary, bg/border, bg/surface, bg/on-primary, primary/accent, surface/on-primary. Borders are hairlines, not the only state indicator.

## Typography
- Display: Barlow Condensed, 500–700, for headlines and short role titles; chosen for athletic editorial character.
- Body and interface: DM Sans variable, for readable workspace and marketing copy.
- Both use `next/font` with self-hosted output and `display: swap`; no runtime Google Fonts stylesheet.
- Display size: fluid `clamp()` scale; dashboard stays DM Sans for dense reading. Tabular figures retained for metrics.

## Shape language
- Content surfaces: 12–16px corners; controls 8–9px.
- Hairline borders establish structure; shadows are reserved for the hero preview and one hover surface.
- Warm paper, clay, and slate-blue accents; no sage-green theme, generic gradients, or decorative grid textures.

## Density and spacing
- Marketing sections: 80–150px vertical breathing room for major story beats; connective content is tighter.
- Content cards use 20–27px inner spacing; lists use deliberate row gaps and hairlines.
- Section boundary mechanism: alternating paper tint, with hairline dividers for actual data boundaries.
- Dashboard density remains task-first, with a compact sidebar and a 24px content canvas on desktop.

## Structure
- Marketing macrostructure: Product Demo / Workbench.
- Arc: hook (real owner-workspace capture) → problem and mechanism (daily class, roster, attendance details) → role-specific views → close (owner workspace preview). No customer-proof beat: no verified testimonials, business metrics, or claims were supplied; screenshot data is labelled illustrative.
- Archetypes: static two-destination wordmark nav (N1); split demo hero (H2, left-biased, real screenshot); spec-sheet workflow rows (F6); role-selection index; statement/action close (C2); minimal masthead footer (Ft1).
- App shell: existing sidebar + contextual topbar; single active-row treatment across dashboard pages.
- Hero: one promise, one sentence of mechanism, owner-view action, portal-preview action, one real product capture.
- Build record: `.tastemaker/log.json`; first Tastemaker entry for this repo. No prior Tastemaker log was present.

## Reference intelligence
- Board: `.tastemaker/reference-board.md` (current sources viewed 2026-11-28).
- Design read: gym-management workspace for independent studio owners, trainers, and members; Persuade on the public home, Operate inside the owner and role portals; athletic editorial, warm-premium, clean data views.
- Dials: variance 6, motion 3, density 5, art direction 6.
- Foundation: existing Next.js App Router, Tailwind v4/shadcn project setup and lucide-react icons. No extra UI or animation dependency added.
- Direction: make role-specific studio operations legible from a real interface capture, then route people to the view built for them.
- Anti-references: former sage-heavy visual world, fabricated metrics or customer quotes, broad gym-software feature claims not implemented in the preview, fake browser chrome, feature-card wall, unnecessary motion, inaccurate Portland address.

## Taste memory
- Profile priors used: none available.
- Decision log: `.tastemaker/decisions.log`.
- Last resolved decisions: none.
- Pending review: warm editorial palette and product-led hero; waiting on user response.
- Profile promotion: none; this palette and brand direction are project-specific.
- Memory precedence: the current redesign request supersedes the existing sage-green styling; the existing Forme name, mark, portal functions, and workspace structure were preserved.

## Assets
- Hero anchor: `/images/owner-workspace-preview.jpg`, a real capture of the current owner dashboard, labelled as illustrative data.
- Supporting photo: existing `/images/forme-studio-hero.png`.
- Logo: existing Forme Activity mark and wordmark treatment preserved; existing favicon files untouched.
- Icon style: existing lucide-react family.

## Motion
- Feel: restrained and direct.
- Curves: `--ease-out: cubic-bezier(.23, 1, .32, 1)`; press feedback 120ms; small controls 180ms.
- Marketing: one 280ms transform/opacity entrance on the product capture. No scroll choreography; the product capture and page must remain immediately readable.
- App shell: no animated sidebar sizing or repeated data entrances; direct state feedback, reduced motion honored globally.
- Reduced motion: removes movement while preserving the final visible state.
- Verified: browser screenshot and `audit_motion.py` pending final pass.

## Do not
- Restore the rejected sage-forward color system without an explicit request.
- Invent business proof, local addresses, pricing, customer names, or performance claims.
- Use the dashboard's sample values as real proof; label them sample data.
