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

## Hazır beceriler

Bu depodaki beceriler sormadan kullanılır; Emir her seferinde onay vermek istemiyor. İş bir beceriye uyuyorsa çağır: arayüz için `frontend-design`, tarayıcıda kontrol için `webapp-testing`, CLAUDE.md bakımı için `claude-md-improver` ve `/revise-claude-md`, varsayılan ayar güvenliği için `/insecure-defaults:audit`, YouTube paketleme ve analiz için `yt-*`, İngilizce metin için `humanizer`, pazarlama metni için `copywriting`, `social`, `product-marketing`, `offers`. Kaynak ve lisanslar `.claude/skills/KAYNAKLAR.md` dosyasında.

Para harcama, dışarıya mesaj gönderme, veri silme ve canlıya alma yine Emir'in açık onayıyla yapılır; beceriler bu kuralı değiştirmez.
