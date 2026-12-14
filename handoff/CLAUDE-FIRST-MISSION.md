# Claude First Mission — Read the Creative Direction, Then Audit the Website

You have the user's established creative direction in this repository. Treat it as the working brief, not a generic suggestion.

## Goal
Build a professional shared creative and web-development system for CASE DE LUEVRA. This repository is the creative-system laboratory; the existing website repository `larxxfx/Case-De-Louvre` is the actual website that will eventually receive approved work.

The user has repeatedly requested premium visual work based on supplied reference videos and images: tactile fabric/velvet-led transitions, cinematic but restrained motion, premium product cards, a boutique entrance experience, and a scroll journey that can reveal interior shelves and product stands. The desired result is realistic, carefully art-directed, responsive, and technically polished—not a generic AI-looking website.

## Inspect both repositories
Inspect this creative-system repository and `https://github.com/larxxfx/Case-De-Louvre`. Read the website's `CLAUDE.md` before website work. Inspect current branches, open PRs, recent commits, architecture, real assets, catalog data, Shopier links, homepage, responsive implementation, animations, tests, and deployment workflow. Do not assume old notes describe current code.

## Deliver a grounded audit
1. What the existing site actually contains today.
2. Current design and component architecture.
3. Real product and packaging assets; flag mockups or generated images that must not be treated as factual product photography.
4. Desktop, iPad, and phone issues.
5. Current motion behavior and opportunities.
6. Performance, accessibility, SEO, and test status.
7. Implementation plan mapped to actual files.
8. A small first prototype recommendation with measurable acceptance criteria.

## Then begin carefully
Do not change the production branch, merge, or deploy. After the audit, start the first implementation on a new feature branch only if scope is clear and changes are isolated and reviewable. Prefer a small prototype of one section or interaction rather than a wholesale homepage rewrite. Preserve the existing site structure, real product data and images, prices, Shopier links, and verified behavior. Open a PR for review.

## Constraints
Follow the brand, motion, and working-agreement documents in this repository. The website's own `CLAUDE.md` overrides this document for project-specific safeguards and commands.
Do not claim to have inspected the original videos unless you can actually open and review those video files. Use accessible project reference images and the user's written direction as supporting context.
