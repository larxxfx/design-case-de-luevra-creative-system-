# Shared Working Agreement — ChatGPT, Claude Code, Ruflo, and GitHub

## Roles
- **User / brand owner:** final authority for creative direction, scope, merge, and production release.
- **ChatGPT:** creative direction support, requirement synthesis, reference analysis, design critique, technical review, and quality gate.
- **Claude Code:** primary repository investigator and implementation engineer; may also produce design proposals and prototypes.
- **Ruflo / specialist agents:** orchestrate genuinely separable work such as research, accessibility review, responsive audit, motion audit, and code review. Verify installed agent capabilities before assigning work.
- **Figma:** editable interface design and prototypes.
- **Adobe / image tools / video tools:** production and refinement of approved visual assets.

## Avoid role collisions
- One agent owns a file or task at a time.
- Do not run parallel edits against the same files.
- Use Git branches and pull requests for meaningful changes.
- Keep decisions and approved specs in this repository so tools share one source of truth.

## Quality gate
Assess every proposal for brand distinction, real-product fidelity, typography and hierarchy, responsive layouts, accessibility, motion and performance, SEO and maintainability, and truthful product/checkout behavior.

## Integration into the existing website
1. Audit the website repository and current state.
2. Propose design direction and implementation plan.
3. Build a small representative prototype on a feature branch.
4. Review rendered result and test desktop, iPad, and phone.
5. Correct issues and document approved components/tokens/assets.
6. Port only approved, tested changes to a dedicated branch in `larxxfx/Case-De-Louvre`.
7. Open a pull request. Do not merge or deploy until the user explicitly approves.

## Production safeguards
The existing website repository's `CLAUDE.md` is authoritative for project-specific safeguards and commands. Never overwrite the site wholesale or replace its catalog, product images, prices, URLs, or working flows.
