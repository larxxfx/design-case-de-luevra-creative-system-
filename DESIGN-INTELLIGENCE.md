# Design Intelligence Engine

A reusable, project-agnostic audit system for the user's product portfolio. This engine lives in the creative-system repository but must not impose Case De Luevra's visual identity on other products.

## Goals

- Inspect source code and the running product, not just repository metadata.
- Produce evidence-backed visual, responsive, motion, accessibility, performance and implementation findings.
- Apply each project's own profile from `profiles/projects.yml`.
- Save durable Markdown + JSON reports and screenshots in the audited project.
- Build one portfolio dashboard from reports gathered across projects.
- Default to read-only audit. Implementation is a separate, explicitly approved phase.

## Components

- `skills/design-intelligence/SKILL.md`: agent procedure for Claude Code/Codex.
- `profiles/projects.yml`: project-specific art direction, product constraints and critical journeys.
- `schemas/audit-report.schema.json`: stable machine-readable report contract.
- `scripts/install-project-adapter.sh`: installs the skill and a project profile into any checkout.
- `scripts/build-dashboard.mjs`: aggregates report JSON files into a static portfolio dashboard.
- `scripts/install-agent-toolkit.sh`: installs the four upstream skills plus this engine skill.

## Install into a project

From this repository:

```bash
bash scripts/install-project-adapter.sh /absolute/path/to/project case-de-luevra
# valid profile keys: case-de-luevra, kesimup, zebit, kats
```

The adapter creates `.design-intelligence/project.yml`, installs the four upstream specialist skills plus the Design Intelligence skill for Claude Code and Codex, and copies the project-specific profile. It refuses to overwrite an existing project profile or Design Intelligence skill unless `--force` is explicitly supplied.

Then open the target project in Claude Code or Codex and ask:

```text
Run a Design Intelligence audit. Read .design-intelligence/project.yml first.
Do not modify application code. Inspect the repository and running UI, capture
desktop/tablet/mobile evidence, and save report.md, report.json and screenshots
under .design-intelligence/reports/<audit-id>/.
```

## Audit workflow

1. **Discover:** identify framework, routes, assets, design tokens, scripts, test setup and existing product constraints.
2. **Understand:** read the project profile and identify critical user journeys. Do not infer missing product facts.
3. **Run:** start the app using existing project instructions; use existing browser automation or the installed `webapp-testing` skill. Never install packages or change project configuration just to force an audit without approval.
4. **Capture:** inspect 390×844, 768×1024 and 1440×900 where the app supports them. Capture page screenshots and relevant interaction states. Include reduced-motion and keyboard checks.
5. **Evaluate:** score only evidence-backed categories. Record N/A where evidence is unavailable; never fabricate scores or claim a browser test ran when it did not.
6. **Report:** write Markdown findings, JSON report conforming to the schema, screenshots and explicit unverified items.
7. **Recommend:** order work by severity, user impact and effort. Keep audit separate from implementation.
8. **Implement only after approval:** create a branch, change the smallest relevant scope, run tests, and compare before/after screenshots. Do not merge or deploy without explicit approval.

## Portfolio dashboard

Collect report directories from one or more project checkouts:

```bash
node scripts/build-dashboard.mjs /path/to/case-project /path/to/kesimup /path/to/zebit /path/to/kats
```

The generated `design-intelligence-dashboard.html` is a static, shareable local report. It aggregates only report JSON files and screenshots found in those project directories; it does not connect to production systems or transmit data.

## Scoring rules

Use 0–100 only when there is enough evidence. Score these dimensions independently: design-system consistency, visual hierarchy, responsive behavior, motion quality, accessibility, performance and implementation quality. Explain the score with concrete evidence. Exclude N/A dimensions from the weighted overall score. A score is not a substitute for findings.

## Safety boundaries

- Audit mode is read-only. Do not edit product source, assets, dependencies, environment variables, secrets, DNS, hosting or production data.
- Never send secrets, customer data, private user content or production credentials to upstream services.
- Never fabricate imagery, product content, metrics, Lighthouse results, accessibility conformance or browser coverage.
- Treat upstream skills as specialist tools, not as permission to override the project profile.
- Respect legal/licensing requirements and review upstream skill changes before updating.
- Do not merge, deploy, publish, purchase or incur paid API usage without explicit approval.


## New project bootstrap

Use the neutral profile for every future repository:

```bash
bash scripts/install-project-adapter.sh /absolute/path/to/new-project new-project
```

After installation, inspect the project's documentation, code, assets and existing UI; update .design-intelligence/project.yml with verified project-specific constraints before implementation. Never reuse another project's brand identity by default. The adapter accepts any profile registered in profiles/projects.yml.
