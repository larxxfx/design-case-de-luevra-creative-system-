# Agent design toolkit

This repository uses seven upstream specialist systems as an opt-in, locally installed toolchain and hosts the eighth system: the reusable Design Intelligence audit workflow. Upstream code remains in its original repositories; this project does not silently vendor or fork it.

## Upstream systems and roles

| System | Upstream | Role |
|---|---|---|
| Design DNA | https://github.com/zanwei/design-dna | Extract approved reference screenshots/pages into reusable design tokens and style profiles. |
| Anthropic Skills | https://github.com/anthropics/skills | `frontend-design`, `webapp-testing` and `skill-creator` workflows. |
| Taste Skill | https://github.com/Leonxlnx/taste-skill | Frontend art direction, authentic imagery, layout and browser quality gates. |
| Scroll Craft | https://github.com/nateherkai/scroll-craft | Selective scroll-led storytelling, depth planning, responsive motion and verification. |
| Impeccable | https://github.com/pbakaus/impeccable | Design critique, interface polish, audits and project-aware frontend guidance. |
| GSAP Skills | https://github.com/greensock/gsap-skills | Official GSAP API, timelines, ScrollTrigger, framework integration and animation performance. |
| Three.js Skills | https://github.com/CloudAI-X/threejs-skills | Current Three.js API, 3D scenes, PBR materials, lighting, loaders, interaction and performance. |
| Design Intelligence | https://github.com/larxxfx/design-case-de-luevra-creative-system- | Project-aware audits, profiles, evidence-backed reports and portfolio quality tracking. |
| Design Intelligence | This repository | Cross-project audit procedure, project profiles, report schema and portfolio dashboard. |

## Install the upstream toolkit

From the repository root:

```bash
bash scripts/install-agent-toolkit.sh
```

Requirements: Git, Node.js/npm and network access. Restart Claude Code/Codex after installation. The script has not been executed as part of this documentation change; verify the installed skill list on the target machine.

## Install the shared audit engine into any project

```bash
bash scripts/install-project-adapter.sh /absolute/path/to/project case-de-luevra
# profiles: case-de-luevra, kesimup, zebit, kats
```

The adapter writes the selected profile to `.design-intelligence/project.yml` and installs all seven upstream specialist systems plus the Design Intelligence skill for Claude Code and Codex. Existing profile/Design Intelligence skill files are not overwritten unless `--force` is passed.

## Run an audit

Open the target project in Claude Code or Codex and ask:

```text
Run a Design Intelligence audit. Read .design-intelligence/project.yml first.
Keep it read-only. Inspect the repository and running UI, capture desktop,
tablet and mobile evidence, and save report.md, report.json and screenshots
under .design-intelligence/reports/<audit-id>/.
```

Build a portfolio dashboard from multiple checkouts:

```bash
node scripts/build-dashboard.mjs /path/to/case-project /path/to/kesimup /path/to/zebit /path/to/kats
```

The dashboard is generated locally from report JSON and available screenshots; it has no live production connection.

## Required execution order

1. Read this file, `DESIGN-INTELLIGENCE.md` and the target project's instructions/profile.
2. For reference-led design work, use Design DNA first and save reusable profiles only when useful.
3. Use Taste Skill for page-level art direction and implementation critique.
4. Use Scroll Craft only when the brief benefits from scroll-led storytelling; it is not a mandate to add complex motion.
5. Use Anthropic `frontend-design` for distinctive UI decisions and `webapp-testing` for browser verification. Use `skill-creator` only for skill authoring.
6. Run existing project checks and report commands actually run and their results.

## Project-specific precedence and safety

The target project's approved product, brand, content, architecture, accessibility and performance requirements always outrank generic upstream defaults. Use the matching profile in `profiles/projects.yml`; never apply Case De Luevra styling to KesimUp, ZeBit, KATS or future projects by default.

- Audit mode is read-only. Do not change application source, assets, dependencies, environment variables, production data, DNS or hosting during an audit.
- Never invent product facts, imagery, scores, Lighthouse metrics, accessibility conformance or browser coverage.
- Keep screenshots/reports free of secrets, customer records and sensitive personal data.
- Honor reduced-motion preferences and inspect mobile/tablet layouts.
- Never merge, deploy, alter DNS/production settings, publish, purchase or incur paid API usage without explicit approval.
- Implementation is a separate user-approved phase on a feature branch with tests and before/after evidence.


## Mandatory automatic specialist routing

Automatic selection and use of relevant installed specialists is the default. Do not ask the user which helper to invoke.

- Design DNA: analyze approved references, extract design tokens and establish project-specific visual profiles.
- Taste Skill: art direction, hierarchy, typography, layout, imagery and frontend polish.
- Anthropic frontend-design: frontend design decisions and implementation.
- Anthropic webapp-testing: browser interaction, responsive and regression verification.
- Scroll Craft: scroll-led storytelling and scroll-driven motion only when it materially serves the brief.
- Anthropic skill-creator: only when creating or refining reusable skills.
- Design Intelligence: project discovery, profile-aware audits and evidence-backed reports.

Read the target project's own instructions and active profile first. Use specialists selectively; do not run every skill for unrelated work. Project-specific approved identity, product facts, architecture, accessibility and performance constraints outrank generic upstream defaults. Never carry visual identity or assumptions from one project into another. If a skill is missing or unavailable, say so accurately and never claim it ran. Report which specialists were actually used and why.

The user's permission covers choosing and invoking relevant installed skills for analysis, design, implementation assistance and testing without repeated approval. It does not authorize deleting or overwriting existing files, paid API usage, purchases, secrets disclosure, production data changes, DNS/domain/hosting changes, pull-request merging, deployment or publishing. Preserve local customizations and existing behavior.


## Bootstrap any future project

For a new repository, use the neutral new-project profile; never borrow an existing project's identity:

```bash
bash scripts/install-project-adapter.sh /absolute/path/to/new-project new-project
```

Then inspect that repository's README, existing instructions, source, assets and running UI. Replace the starter values in .design-intelligence/project.yml with evidence-backed project-specific product constraints, brand direction and critical journeys before substantive design work. Keep unknowns explicit; do not invent a brand or product facts. The adapter accepts any profile key registered in profiles/projects.yml.


## Additional specialist routing — Impeccable, GSAP and Three.js

- **Impeccable:** use for design critique, audit, polish and frontend quality improvements. Run /impeccable init when setting up a fresh project after installation. Its generic recommendations must never override the approved brand or product constraints.
- **GSAP Skills:** use the relevant gsap-core, gsap-timeline, gsap-scrolltrigger, gsap-react, gsap-plugins, gsap-performance, gsap-utils or gsap-frameworks skill when implementing or reviewing motion. Prefer GSAP only when it fits the existing stack; do not add the GSAP runtime package just because the skill is installed.
- **Three.js Skills:** use relevant threejs-* skills only for a justified 3D scene, product viewer, lighting, materials, asset pipeline or performance task. Do not add Three.js/React Three Fiber dependencies or a 3D scene just because the skills are installed.
- **Design Intelligence:** use the shared project profile and read-only audit workflow for cross-project quality audits. Keep project profiles isolated.

Use reduced-motion alternatives, mobile/tablet fallbacks and performance budgets. 3D and scroll effects are opt-in per task, not global defaults.
