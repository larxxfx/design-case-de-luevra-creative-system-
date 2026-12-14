# Creative Toolchain Setup

## Goal

Use one shared production standard for CASE DE LUEVRA across ChatGPT and Claude Code. This document defines the tools, responsibilities, and setup boundaries. It does not authorize production-site changes, paid generation, PR merging, deployment, DNS changes, or purchases.

## Shared source of truth

- Creative direction, product truth, visual constraints, and workflow live in this repository.
- The production website remains in `larxxfx/Case-De-Louvre`; do not rename that historical repository.
- Both assistants must read this repository's `README.md`, `CLAUDE.md`, `brand/BRAND-AND-ART-DIRECTION.md`, `creative/REFERENCE-AND-MOTION-DIRECTION.md`, and `workflows/WORKING-AGREEMENT.md` before proposing implementation.
- Use isolated feature branches and pull requests. Do not edit production directly.

## Tool roles

### ChatGPT
- Use connected Adobe tools for Firefly image creation/editing and supported Adobe media workflows.
- Use connected Runway tools for reference-guided image/video generation and editing when the account permits it.
- Use ChatGPT for creative direction, prompt design, visual critique, requirements, and review.
- Do not assume credits or paid access are available. Check account/tool availability before starting generation. Never start paid generation without the user's clear approval.

### Claude Code
- Use Claude Code for repository inspection, implementation, local build/test runs, responsive checks, and integration of approved assets.
- Claude must use the user's own Claude-supported MCP/connectors or local applications. ChatGPT's connected Adobe/Runway sessions and credentials are not automatically shared with Claude.
- Configure Adobe/Runway separately in Claude only through their currently supported official integrations/MCP servers. Do not copy API keys, OAuth tokens, cookies, or secrets into this repository, prompts, source files, or GitHub.
- If an official connector is unavailable, Claude should work with approved exported assets in the project rather than inventing an integration.

### Website motion
- Use GSAP + ScrollTrigger only where it materially improves the experience and after checking the existing stack and license/hosting constraints.
- Prefer CSS transitions and transforms for simple interactions. Keep animation progressive, performant, and accessible.
- Respect `prefers-reduced-motion`, mobile Safari/iPad performance, and avoid scroll hijacking.
- Keep video assets short, compressed, responsive, and optional; provide a still-image fallback.

### Adobe After Effects
- Use the desktop application for advanced compositing/motion graphics when needed. It is not automatically available as a Claude or ChatGPT connector just because Adobe tools are connected.
- Export web-ready MP4/WebM or image sequences only after validating dimensions, codec, size, and visual quality.

## Asset and product integrity

- The real approved product photo is the source of truth. Do not regenerate, reshape, recolor, redraw, or hallucinate the product.
- Preserve exact product silhouette, dimensions, cut-outs, seams, texture, print, color, and hardware.
- AI may create or extend the environment/background, lighting, fabric, and atmosphere around the product, but edits must not alter the product itself.
- No fake 360-degree viewer from a still image.
- No QR codes.
- No unrelated banners. Each banner must support the section's content and use the same brand art direction.
- Keep all text, products, buttons, and imagery within their intended layout; verify no overlap, clipping, overflow, wrong product placement, or broken mobile composition.

## Recommended workflow

1. ChatGPT writes the creative brief and asset-specific prompt using the approved real product image.
2. User approves any paid generation or external service spend.
3. Generate a small number of controlled image/video variations in Adobe or Runway.
4. Review product fidelity and visual consistency before selecting assets.
5. Claude integrates selected assets into an isolated feature branch and builds motion with CSS/GSAP where appropriate.
6. Run project checks and inspect desktop, tablet/iPad, and mobile Safari layouts.
7. Open a PR with before/after screenshots, asset inventory, test output, performance notes, and known limitations.
8. User explicitly approves merge and deployment.

## Security and access

- Never commit secrets, API keys, access tokens, private signed media URLs, or personal credentials.
- Each user must authorize the tools in their own account. One assistant's connected apps do not grant the other assistant access.
- Do not claim a tool is connected until an actual authenticated test succeeds.
- Do not buy subscriptions, credits, or upgrade plans without explicit user approval.

## Definition of ready

The toolchain is ready only when:
- ChatGPT's Adobe and Runway connections can be used successfully in the current ChatGPT session.
- Claude's own Adobe/Runway access has been separately configured and tested, or the limitation is documented.
- Both assistants can read this repository's creative standards.
- The production site remains unchanged until a scoped prototype is approved.
