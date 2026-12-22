# Shared Creative System — Claude Code instructions

Before design or audit work, read README.md, AI_TOOLKIT.md and DESIGN-INTELLIGENCE.md. For audits, read .design-intelligence/project.yml when present and use the local Design Intelligence skill at .claude/skills/design-intelligence/SKILL.md.

## Automatic specialist routing
- Design DNA: approved reference analysis and design-token extraction.
- Anthropic frontend-design: frontend design decisions; webapp-testing: browser verification; skill-creator: skill authoring only.
- Taste Skill: art direction, layout, typography, imagery and frontend polish.
- Scroll Craft: use only for meaningful scroll-led storytelling and motion.
- Design Intelligence: project-profile-aware read-only audits and evidence-backed reports.
- Impeccable: design critique, audit and polish; do not override the active project profile.
- GSAP Skills: relevant GSAP timelines, ScrollTrigger, framework integration and performance.
- Three.js Skills: justified 3D scenes, materials, lighting, loaders, interaction and optimization.

Use only specialists relevant to the task. Never carry Case De Luevra's visual identity into another project. Read the target project's own instructions and profile first. Respect mobile/tablet layouts, accessibility, reduced motion and performance. Never claim a skill ran unless it was actually invoked.

Audits are read-only by default. Implementation requires an explicit user request and a feature branch. Do not merge, deploy, publish, change DNS/production settings, or incur paid API usage without explicit approval.

## Core skill set
`.claude/skills/` holds the core skills shared across all of Emir's projects; sources and licenses are in `.claude/skills/KAYNAKLAR.md`. Use them without asking whenever the task fits: `frontend-design` for UI, `webapp-testing` for browser verification, `playwright-cli` for browsing, screenshots and page recordings, `claude-md-improver` and `/revise-claude-md` for CLAUDE.md upkeep, `/insecure-defaults:audit` for insecure defaults, `yt-*` for YouTube packaging and analysis, `humanizer` for English prose, `copywriting`, `social`, `product-marketing`, `offers` for marketing copy, `social-media-manager` for social calendars and strategy, `social-media-analyzer` for social metrics.
- Ask Emir before using `playwright-cli` to sign in, submit a form, post or buy anything. No scraping of social platforms.
- These skills do not change the approval rules above (merge, deploy, publish, paid usage, deletion).

- `cook` ([Leonxlnx/cook](https://github.com/Leonxlnx/cook) `5e321f1`, MIT, `.claude/skills/LICENSE-cook`) runs only when Emir types `/cook` (`disable-model-invocation: true` was added to its front matter; nothing else changed). It is not in the use-without-asking list: it runs for hours and uses limits fast, so never start or suggest it on your own. Approval rules for publishing, merging and deployment still apply while it runs.
