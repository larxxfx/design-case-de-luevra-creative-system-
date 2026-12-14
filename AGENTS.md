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
