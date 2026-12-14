#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";

const args = process.argv.slice(2);
const roots = [];
let output = path.resolve("design-intelligence-dashboard.html");
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === "--out") {
    if (!args[i + 1]) {
      console.error("Missing path after --out");
      process.exit(2);
    }
    output = path.resolve(args[i + 1]);
    i += 1;
  } else if (args[i].startsWith("--")) {
    console.error(`Unknown option: ${args[i]}`);
    process.exit(2);
  } else {
    roots.push(args[i]);
  }
}
if (!roots.length) {
  console.error("Usage: node scripts/build-dashboard.mjs /path/to/project [project2 ...] [--out dashboard.html]");
  process.exit(2);
}

const reports = [];
const outputDir = path.dirname(output);
const assetRoot = path.join(outputDir, path.basename(output, ".html") + "-assets");

for (const rawRoot of roots) {
  const root = path.resolve(rawRoot);
  const projectLabel = path.basename(root);
  const reportsRoot = path.join(root, ".design-intelligence", "reports");
  let auditDirs = [];
  try {
    auditDirs = await fs.readdir(reportsRoot, { withFileTypes: true });
  } catch {
    console.warn(`No report directory found: ${reportsRoot}`);
    continue;
  }
  for (const dir of auditDirs.filter((entry) => entry.isDirectory())) {
    const auditDir = path.join(reportsRoot, dir.name);
    const reportPath = path.join(auditDir, "report.json");
    try {
      const report = JSON.parse(await fs.readFile(reportPath, "utf8"));
      const projectName = report.project?.name || projectLabel;
      const safeProject = projectName.replace(/[^a-z0-9_-]+/gi, "-").toLowerCase();
      const copiedScreenshots = [];
      for (const screenshot of report.artifacts?.screenshots || []) {
        const source = path.resolve(auditDir, screenshot);
        const relative = path.relative(auditDir, source);
        if (relative.startsWith("..") || path.isAbsolute(relative)) continue;
        try {
          const stat = await fs.stat(source);
          if (!stat.isFile()) continue;
          const targetRelative = path.join(safeProject, dir.name, path.basename(source));
          const target = path.join(assetRoot, targetRelative);
          await fs.mkdir(path.dirname(target), { recursive: true });
          await fs.copyFile(source, target);
          copiedScreenshots.push(path.relative(outputDir, target).split(path.sep).join("/"));
        } catch {
          // Missing screenshots are recorded as unavailable, never fabricated.
        }
      }
      reports.push({
        project: projectName,
        repository: report.project?.repository || "",
        audit: report.audit || {},
        scores: report.scores || {},
        findings: report.findings || [],
        screenshots: copiedScreenshots,
        source: path.relative(process.cwd(), reportPath)
      });
    } catch (error) {
      console.warn(`Skipping invalid report ${reportPath}: ${error.message}`);
    }
  }
}

const data = JSON.stringify(reports).replace(/</g, "\\u003c");
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Design Intelligence — Portfolio Dashboard</title>
<style>
:root{color-scheme:dark;--bg:#101114;--panel:#191b20;--line:#30333a;--text:#f2f0ec;--muted:#a7a8ad;--accent:#c6a77b;--red:#e28a82;--orange:#e5b36d;--blue:#8eb5dc}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:15px/1.5 Inter,ui-sans-serif,system-ui,sans-serif}
main{max-width:1240px;margin:auto;padding:36px 22px 72px}.eyebrow{color:var(--accent);font-size:12px;letter-spacing:.16em;text-transform:uppercase}
h1{font-size:clamp(30px,5vw,48px);letter-spacing:-.04em;margin:8px 0}p{color:var(--muted)}.top{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;margin-bottom:28px}
.summary{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:22px 0 34px}
.card,.project{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:18px}.metric{font-size:28px;font-weight:650;letter-spacing:-.04em}.label{font-size:12px;color:var(--muted)}
h2{font-size:20px;margin:28px 0 12px}.projects{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.project-head{display:flex;justify-content:space-between;gap:12px;align-items:start}.score{font-size:30px;font-weight:700;color:var(--accent)}
.pill{font-size:11px;border:1px solid var(--line);padding:4px 8px;border-radius:999px;color:var(--muted)}
.finding{border-top:1px solid var(--line);padding:12px 0}.sev{font-size:10px;text-transform:uppercase;letter-spacing:.1em}.critical,.high{color:var(--red)}.medium{color:var(--orange)}.low,.info{color:var(--blue)}
.shots{display:flex;gap:10px;overflow:auto;margin-top:12px}.shots img{width:180px;aspect-ratio:16/10;object-fit:cover;border-radius:8px;border:1px solid var(--line)}
.empty{border:1px dashed var(--line);padding:30px;border-radius:16px;color:var(--muted)}
footer{margin-top:40px;border-top:1px solid var(--line);padding-top:18px;color:var(--muted);font-size:12px}
@media(max-width:760px){main{padding:24px 14px 48px}.summary{grid-template-columns:repeat(2,minmax(0,1fr))}.projects{grid-template-columns:1fr}}
</style></head>
<body><main><div class="top"><div><div class="eyebrow">Portfolio quality system</div><h1>Design Intelligence</h1><p>Evidence-based product and interface audits across your projects.</p></div><div class="pill" id="generated"></div></div>
<section class="summary" id="summary"></section><h2>Project audits</h2><section class="projects" id="projects"></section><footer>Generated locally from project report.json files. Scores and findings are only as reliable as the evidence recorded in each audit. No live production connection.</footer></main>
<script id="report-data" type="application/json">${data}</script>
<script>
const reports=JSON.parse(document.getElementById('report-data').textContent);
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
document.getElementById('generated').textContent='Generated '+new Date().toLocaleString();
const findings=reports.flatMap(r=>r.findings||[]);
const critical=findings.filter(f=>['critical','high'].includes(f.severity)).length;
const scored=reports.map(r=>r.scores?.overall).filter(v=>typeof v==='number');
const avg=scored.length?Math.round(scored.reduce((a,b)=>a+b,0)/scored.length):'—';
const summary=[['Projects audited',new Set(reports.map(r=>r.project)).size],['Audit reports',reports.length],['High-priority findings',critical],['Average score',avg]];
for(const [label,value] of summary){const c=el('div','card');c.append(el('div','metric',String(value)));c.append(el('div','label',label));document.getElementById('summary').append(c)}
const host=document.getElementById('projects');
if(!reports.length)host.append(el('div','empty','No audit reports found yet. Run the Design Intelligence skill in a project, then rebuild this dashboard.'));
for(const r of reports.sort((a,b)=>(b.audit?.createdAt||'').localeCompare(a.audit?.createdAt||''))){
 const card=el('article','project');const head=el('div','project-head');const left=el('div');left.append(el('h2','',r.project));left.append(el('div','label',(r.repository||'')+' · '+(r.audit?.createdAt||'Date not recorded')));head.append(left);head.append(el('div','score',typeof r.scores?.overall==='number'?Math.round(r.scores.overall)+'/100':'N/A'));card.append(head);
 const counts={critical:0,high:0,medium:0,low:0};for(const f of r.findings)if(counts[f.severity]!==undefined)counts[f.severity]++;
 const tags=el('p');tags.textContent=Object.entries(counts).filter(([,v])=>v).map(([k,v])=>k+': '+v).join('  ·  ')||'No findings recorded';card.append(tags);
 for(const f of r.findings.slice(0,5)){const row=el('div','finding');row.append(el('div','sev '+(f.severity||'info'),f.severity||'info'));row.append(el('strong','',f.title||'Untitled finding'));if(f.impact)row.append(el('p','',f.impact));card.append(row)}
 if(r.screenshots?.length){const shots=el('div','shots');for(const src of r.screenshots){const img=document.createElement('img');img.src=src;img.alt='Audit screenshot';shots.append(img)}card.append(shots)}
 host.append(card);
}
</script></body></html>`;
await fs.mkdir(outputDir,{recursive:true});
await fs.writeFile(output,html,"utf8");
console.log(`Built ${output} from ${reports.length} audit report(s).`);
