# Shared creative-system and Design Intelligence agent instructions

Before any audit or creative-system change, read `README.md`, `AI_TOOLKIT.md` and `DESIGN-INTELLIGENCE.md`.

## Cross-project audits

When asked to analyze a product:
1. Read the target checkout's `.design-intelligence/project.yml` and follow its active profile.
2. Use the `design-intelligence` skill. Audit mode is read-only.
3. Inspect repository source and the running UI where possible; capture mobile, tablet and desktop evidence.
4. Save `report.md`, `report.json` and screenshots under `.design-intelligence/reports/<audit-id>/`.
5. Never fabricate scores, test results, product facts or browser coverage. State what could not be verified.
6. Build the portfolio dashboard with `node scripts/build-dashboard.mjs /path/to/project...` when report aggregation is requested.

Install the complete toolkit and the selected project profile with:

```bash
bash scripts/install-project-adapter.sh /absolute/path/to/project <case-de-luevra|kesimup|zebit|kats>
```

## Specialist skill routing

- Design DNA: extract reusable design tokens and reference characteristics.
- Taste Skill: art direction, visual hierarchy, layout and finish.
- Scroll Craft: use only for intentional scroll-led storytelling; always consider mobile and reduced motion.
- Anthropic `frontend-design`: frontend design decisions.
- Anthropic `webapp-testing`: browser verification.
- Anthropic `skill-creator`: authoring or refining reusable skills only.

## Brand and safety precedence

The active project profile and approved product decisions outrank upstream examples. Do not copy one project's palette, typography or art direction into another. Do not invent product facts or assets. Keep sensitive data out of screenshots and reports.

Do not change application source during a read-only audit. Implementation requires an explicit request and should happen on a feature branch with tests and before/after evidence. Never merge, deploy, publish, alter DNS/production settings or incur paid API usage without explicit approval.

This repository does not deploy or directly mutate the production website.

## Mandatory automatic specialist routing

Do not ask the user which specialist to use. Automatically select and invoke relevant installed skills based on the task:
- Design DNA for reference analysis and design-token extraction.
- Taste Skill for art direction, layout, typography, imagery and frontend polish.
- Anthropic frontend-design for frontend design work.
- Anthropic webapp-testing for browser and responsive verification.
- Scroll Craft only for meaningful scroll-led storytelling/motion.
- Anthropic skill-creator only for skill authoring.
- Design Intelligence for profile-aware audits and evidence-backed reports.

Read the active project's own instructions and profile first. Keep project identities isolated. Use only relevant skills, never claim a skill ran unless it was actually invoked, and report unavailable skills honestly. The user authorizes automatic skill selection/invocation without asking; this is not permission for destructive file changes, paid usage, purchases, secrets disclosure, production data changes, DNS/domain/hosting changes, PR merging, deployment or publishing.


## Future project bootstrap

For any new repository, run the project adapter with the neutral new-project profile. Then inspect the repository and update .design-intelligence/project.yml with evidence-backed project-specific identity, constraints and user journeys before substantive design work. Do not inherit another project's design system. The adapter accepts any profile key registered in profiles/projects.yml.


## Additional specialist routing

- Impeccable: design critique, audits and polish; do not let generic defaults override the active project profile.
- GSAP Skills: use relevant official GSAP skills for timelines, ScrollTrigger, framework integration and animation performance. Do not add runtime dependencies without implementation need.
- Three.js Skills: use relevant three.js skills for justified 3D scenes, lighting, materials, loaders, interactions and optimization. Do not add gratuitous 3D or dependencies.
- Design Intelligence remains the profile-aware audit and reporting system.

Always respect the active project's identity, mobile/tablet behavior, reduced-motion preferences, accessibility and performance budget.
