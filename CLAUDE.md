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

## Video araçları (23 Aralık 2026)
Kaynak ve lisanslar `.claude/skills/KAYNAKLAR.md` dosyasında. Bunlar da temel setin parçası; iş uyuyorsa sormadan kullanılır (graphify ve caveman hariç, onlar yalnızca Emir yazınca çalışır).
- Superpowers akışı: yeni özellik veya büyük değişiklikte `brainstorming` → `writing-plans` → `test-driven-development` → `executing-plans` → `requesting-code-review` → `verification-before-completion`; hata ayıklamada `systematic-debugging`. Küçük işte akış atlanır. `subagent-driven-development` iş gerçekten paralel bölünebiliyorsa kullanılır; alt ajan zorunlu değil. Bitmiş iş projenin kendi test veya kontrol komutuyla bir kez denetlenir.
- `ponytail`: kod yazmadan önce aynı işi yapan kod projede var mı bak, varsa onu kullan; istenmeyen özellik, ayar ve soyutlama ekleme. `ponytail-review` gereksiz ve tekrar eden kodu bulmak için.
- `graphify`: dosyalar arası bağımlılık grafiği. Yalnızca Emir `/graphify` yazınca çalışır, çünkü `graphifyy` Python paketini kurar ve büyük projede uzun sürer. `graphify-out/` klasörü varsa "X neye bağlı", "Y'yi kim çağırıyor" gibi sorularda önce oradaki `GRAPH_REPORT.md` ve `graph.json` kullanılır.
- `caveman`: yalnızca Emir `/caveman` yazınca açılır, "stop caveman" ya da "normal mode" ile kapanır. Kapalıyken yanıtlar her zamanki gibi tam Türkçe cümlelerle yazılır.
- Çalışma kuralları (Karpathy): önce düşün, varsayımı söyle, belirsizse sor; en basit çözümü seç; yalnızca işin gerektirdiği satırlara dokun, çevredeki kodu düzeltmeye kalkma; başarı ölçütünü baştan yaz ve test ya da kontrol komutuyla doğrula. Ayrıntı `andrej-karpathy-skills` eklentisinde (`.claude/settings.json`).
- Bu araçlar onay kurallarını (birleştirme, canlıya alma, yayın, ödeme, silme) değiştirmez.

## Ortak ajan ve beceri seti (29 Aralık 2026)
Emir'in isteğiyle bütün projelerdeki ortak set buraya da kuruldu. İş uyuyorsa sormadan kullanılır; kaynak ve lisanslar `.claude/skills/KAYNAKLAR.md` içinde.

| İş | Beceri ya da ajan |
|---|---|
| Blender: 3B sahne, ürün görseli, model, web için GLB | `blender-studyo`, `blender-yapimci`, `blender-denetci` (son ikisi ajan). Açık Blender gerekmez, bulutta `bpy` ile çalışır |
| Tasarımın yönü ve ince ayarı | `vitrudio-tasarim`, `design-dna`, `apple-design`, `impeccable`, `better-typography`, `better-colors`, `better-layout`, `better-ui` |
| Gönderi, afiş, logo, baskı | `vitrudio-grafik`, `logo-design`, `printdesign`, `grafik-tasarimci` |
| Biten işe ikinci göz (ajanlar) | `tasarim-denetci`, `qa-reviewer` |
| Hareket ve kaydırma sahnesi | `emil-design-eng`, `choreograph`, `scroll-craft`, `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-react`, `gsap-frameworks`, `gsap-performance`, `gsap-utils` |
| Three.js ile 3B | `threejs-*` |
| Video ve Instagram | `explainer-video`, `video-editing-skill`, `ig-reel`, `ig-carousel`, `ig-profile` |
| Müşteri sitesi, Google, satış | `walk-in`, `seo-audit`, `cro`, `sales-enablement` |
| Altyapı | `supabase`, `supabase-postgres-best-practices`, `workers-best-practices`, `wrangler` |
| Güvenlik incelemesi | `security-audit`, rehber modunda; tam denetim yalnızca Emir isterse |
| Geliştirme akışı | `dispatching-parallel-agents`, `receiving-code-review`, `using-git-worktrees`, `finishing-a-development-branch`, `writing-skills` |
| Yeni beceri yazmak | `skill-creator` |

- Bu projenin kendi marka kimliği, renkleri ve kuralları becerilerdeki genel önerilerden önce gelir.
- `impeccable` betikleri ilk çalıştırmada derlenmiş bir motor indirir. İndirmeden önce Emir'e sorulur; yönergeleri motor olmadan da okunabilir.
- `ig-reel` puanlayıcısı İngilizce kelimelere bakar, Türkçe metinde ölçü alınmaz. `explainer-video` için Chrome ya da Chromium gerekir.
- Onay kuralları (birleştirme, canlıya alma, yayın, ödeme, silme) değişmez.
