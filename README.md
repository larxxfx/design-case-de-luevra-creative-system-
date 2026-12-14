# Case De Luevra — Creative System

A shared design and agent-workflow reference for Case De Luevra. This repository defines reusable visual standards and tool orchestration; it is not a replacement for the production website repository.

## Agent design toolkit

Four upstream systems are integrated as installable project skills:

- **Design DNA** — https://github.com/zanwei/design-dna — reference analysis and reusable design profiles.
- **Anthropic Skills** — https://github.com/anthropics/skills — `frontend-design`, `webapp-testing` and `skill-creator`.
- **Taste Skill** — https://github.com/Leonxlnx/taste-skill — art direction, authentic visual assets and frontend quality gates.
- **Scroll Craft** — https://github.com/nateherkai/scroll-craft — intentional scroll storytelling, layered heroes and responsive motion verification.

Run `bash scripts/install-agent-toolkit.sh` from this repository root to install the skills for Claude Code and Codex. Requirements: Git, Node.js/npm and network access. Restart agent sessions after installation.

Read [AI_TOOLKIT.md](AI_TOOLKIT.md) for the workflow, project-specific precedence rules and safety boundaries.

## Brand constraints

The creative system must remain specific to Case De Luevra. Upstream examples are references, not permission to copy another brand's identity. Preserve approved brand decisions and real product truth; prefer tactile, photographic materials, refined typography and purposeful motion. Avoid generic AI-looking visuals, gradients/glows, cartoon treatments and gratuitous 3D. Mobile and tablet compositions, accessibility and reduced motion are first-class requirements.

## Relationship to production

The production implementation lives in [larxxfx/Case-De-Louvre](https://github.com/larxxfx/Case-De-Louvre). This creative-system repository does not automatically change or deploy that site. Changes to production require a separate reviewed change in the production repository.
