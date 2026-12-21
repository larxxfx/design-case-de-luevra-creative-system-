# Bu klasördeki becerilerin kaynağı

Beceriler değiştirilmeden kopyalandı (Z-form ve NØVEX depolarındaki kopyalarla aynı sürüm). Güncellemek için aynı kaynaktan yeniden kopyalayın; yerinde düzenlemeyin. Bu dosyalar `/plugin` gerektirmeden her Claude Code oturumunda (iPad bulut oturumu dahil) otomatik yüklenir.

| Beceri | Kaynak | Sürüm (commit) | Lisans |
|---|---|---|---|
| frontend-design, webapp-testing | [anthropics/skills](https://github.com/anthropics/skills) | `c82f95b` (2026-12-04) | Apache-2.0, her klasörde `LICENSE.txt` |
| claude-md-improver, `/revise-claude-md` komutu (`.claude/commands/`) | [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) `plugins/claude-md-management` | `c9308d8` (2026-12-18) | Apache-2.0, `LICENSE-claude-md-management` |
| insecure-defaults (eklenti, kopyalanmadı) | [trailofbits/skills](https://github.com/trailofbits/skills) | `.claude/settings.json` içinde sabit commit `c8b8821` | CC-BY-SA-4.0 |
| yt-package, yt-retention, yt-shorts, yt-viral, yt-script, yt-edit | [Jakeschincariol/youtube-agent-skill](https://github.com/Jakeschincariol/youtube-agent-skill) | `a2feb21` (2026-09-16) | MIT, `LICENSE-youtube-agent-skill` |
| humanizer | [blader/humanizer](https://github.com/blader/humanizer) | `772ddef` (2026-12-20) | MIT, `LICENSE-humanizer` |
| copywriting, social, product-marketing, offers | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | `90606af` (2026-12-17) | MIT, `LICENSE-marketingskills` |

Notlar:
- YouTube becerileri yalnızca yazar ve analiz eder; hiçbir şey yüklemez, API anahtarı istemez.
- `humanizer` yalnızca İngilizce metin içindir.
- `insecure-defaults` çok sayıda paralel tarama yaptığı için yalnızca güvenlik ayarlarına dokunan işlerde çalıştırılır. iPad bulut oturumunda yüklendiği henüz denenmedi: `/insecure-defaults:audit` komutu görünüyorsa yüklenmiştir.
- Pazarlama becerilerinin kaynak deposu ücretli araçlar da öneriyor; bunlar kullanılmadan önce Emir'e sorulur.
