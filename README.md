# Case De Luevra — Creative System

A shared design and agent-workflow reference for Case De Luevra. This repository also hosts the reusable Design Intelligence Engine used across the user's project portfolio; project-specific profiles prevent Case De Luevra's art direction from leaking into other products.

## Agent design toolkit

Seven upstream specialist systems are integrated as installable project skills; Design Intelligence is the eighth shared system:

- **Design DNA** — https://github.com/zanwei/design-dna — reference analysis and reusable design profiles.
- **Anthropic Skills** — https://github.com/anthropics/skills — `frontend-design`, `webapp-testing` and `skill-creator`.
- **Taste Skill** — https://github.com/Leonxlnx/taste-skill — art direction, authentic visual assets and frontend quality gates.
- **Scroll Craft** — https://github.com/nateherkai/scroll-craft — intentional scroll storytelling, layered heroes and responsive motion verification.
- **Impeccable** — https://github.com/pbakaus/impeccable — design critique, audits and frontend polish.
- **GSAP Skills** — https://github.com/greensock/gsap-skills — timelines, ScrollTrigger, framework usage and animation performance.
- **Three.js Skills** — https://github.com/CloudAI-X/threejs-skills — 3D scenes, lighting, materials, loaders and performance.

Run `bash scripts/install-agent-toolkit.sh` from this repository root to install the upstream skills for Claude Code and Codex. Requirements: Git, Node.js/npm and network access. Restart agent sessions after installation.

## Design Intelligence Engine

Design Intelligence is the eighth system. The shared audit engine provides:
- a reusable `design-intelligence` agent skill for Claude Code and Codex;
- separate profiles for Case De Luevra, KesimUp, ZeBit and KATS;
- evidence-backed visual, responsive, motion, accessibility, performance and frontend audits;
- versioned Markdown + JSON reports and screenshot artifacts;
- a static portfolio dashboard aggregating reports from multiple project checkouts.

Read [DESIGN-INTELLIGENCE.md](DESIGN-INTELLIGENCE.md) for setup, audit commands and dashboard generation. Install an adapter into a project with:

```bash
bash scripts/install-project-adapter.sh /absolute/path/to/project <case-de-luevra|kesimup|zebit|kats>
```

Audits are read-only by default. Implementation is a separate, explicitly approved phase.

## Case De Luevra brand constraints

The Case De Luevra profile remains specific to this brand. Upstream examples are references, not permission to copy another brand's identity. Preserve approved burgundy velvet materials, editorial typography, restrained champagne-gold accents and authentic product imagery. Avoid generic AI-looking visuals, gradients/glows, cartoon treatments and gratuitous 3D. Mobile and tablet compositions, accessibility and reduced motion are first-class requirements.

## Relationship to production

The production implementation lives in [larxxfx/Case-De-Louvre](https://github.com/larxxfx/Case-De-Louvre). This creative-system repository does not automatically change or deploy that site. Changes to production require a separate reviewed change in the production repository.
