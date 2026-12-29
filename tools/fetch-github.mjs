#!/usr/bin/env node
/* Busca repositórios e contribuições do GitHub e grava src/app/data/github-data.js.
 * Rodado todo dia pelo GitHub Actions (.github/workflows/deploy.yml).
 * Com GITHUB_TOKEN: gráfico completo dos últimos 12 meses. Sem token: calendário público e API REST. */
import vm from "node:vm";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const USER = process.env.GH_USER || "Breno-J-Oliveira";
const TOKEN = process.env.GH_PAT || process.env.GITHUB_TOKEN || "";
const OUT = path.join(ROOT, "src/app/data/github-data.js");
const H = { "User-Agent": "portfolio-build", Accept: "application/vnd.github+json", ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}) };

async function main() {
  const out = { user: USER, generatedAt: new Date().toISOString(), totals: {}, days: [], repos: [] };
  const request = async (url, init = {}) => {
    const response = await fetch(url, { ...init, signal: AbortSignal.timeout(25000) });
    if (!response.ok) throw new Error("GitHub HTTP " + response.status);
    return response;
  };
  const user = encodeURIComponent(USER);
  const publicRepos = [];
  for (let page = 1; ; page++) {
    const res = await request(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed&page=${page}`, { headers: H });
    const list = await res.json();
    publicRepos.push(...list.filter(r => !r.private));
    if (list.length < 100) break;
  }
  const own = publicRepos.filter(r => !r.fork);
  if (!own.length) throw new Error("Nenhum repositório público encontrado");
  out.repos = own.slice(0, 6).map(x => ({ name:x.name, url:x.html_url, desc:x.description || "", lang:x.language || "", stars:x.stargazers_count, pushed:x.pushed_at }));
  out.totals = { repos:own.length, stars:own.reduce((a,x) => a + x.stargazers_count, 0) };

  if (TOKEN) {
    const query = "query($u:String!){ user(login:$u){ contributionsCollection{ contributionCalendar{ totalContributions weeks{ contributionDays{date contributionCount} } } } } }";
    const res = await request("https://api.github.com/graphql", { method:"POST", headers:H, body:JSON.stringify({query,variables:{u:USER}}) });
    const cal = (await res.json()).data?.user?.contributionsCollection?.contributionCalendar;
    if (!cal) throw new Error("Calendário indisponível no GraphQL");
    out.totals.contributions = cal.totalContributions;
    out.days = cal.weeks.flatMap(w => w.contributionDays.map(d => ({date:d.date,count:d.contributionCount})));
  } else {
    const res = await request(`https://github.com/users/${user}/contributions`, { headers:{"Accept-Language":"en-US"} });
    const html = await res.text();
    const counts = new Map();
    for (const m of html.matchAll(/for="(contribution-day-component-[\d-]+)"[^>]*>(No|[\d,]+) contributions? on/g)) {
      counts.set(m[1], m[2] === "No" ? 0 : Number(m[2].replaceAll(",", "")));
    }
    for (const m of html.matchAll(/data-date="([\d-]+)" id="(contribution-day-component-[\d-]+)"/g)) {
      out.days.push({date:m[1],count:counts.get(m[2])});
    }
    out.days.sort((a,b) => a.date.localeCompare(b.date));
    out.totals.contributions = Number(html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1].replaceAll(",", ""));
  }
  if (new Set(out.days.map(d => d.date)).size < 365 ||
      out.days.reduce((sum,d) => sum + d.count,0) !== out.totals.contributions) {
    throw new Error("Calendário incompleto ou divergente");
  }
  // O gráfico usa apenas os destaques públicos incluindo os trabalhos em equipe.
  const context = vm.createContext({ window: {} });
  for (const file of ["index.js", "projects-extra.js"]) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, "src/app/data", file), "utf8"), context);
  }
  const selected = context.window.PORTFOLIO_DATA.projects.filter(p => p.featured && p.github);
  const names = new Set(selected.map(p => p.github.split("/").pop().toLowerCase()));
  const languages = new Map();
  const featured = publicRepos.filter(repo => names.has(repo.name.toLowerCase()));
  for (const repo of featured) {
    const url = `https://api.github.com/repos/${user}/${encodeURIComponent(repo.name)}/languages`;
    const sizes = await (await request(url, {headers:H})).json();
    for (const [name, bytes] of Object.entries(sizes)) {
      languages.set(name, (languages.get(name) || 0) + bytes);
    }
  }
  out.languageRepos = featured.length;
  out.languages = [...languages].sort((a,b) => b[1]-a[1]);
  const range = out.days[0].date + ".." + out.days.at(-1).date;
  for (const [key, type, filter] of [["commits","commits","author-date:"], ["prs","issues","is:pr created:"], ["issues","issues","is:issue created:"]]) {
    const q = encodeURIComponent(`author:${USER} is:public ${filter}${range}`);
    try {
      const result = await (await request(`https://api.github.com/search/${type}?per_page=1&q=${q}`, {headers:H})).json();
      if (result.incomplete_results || typeof result.total_count !== "number") {
        console.warn("Busca incompleta; omitindo a métrica desta atualização:", key);
        continue;
      }
      out.totals[key] = result.total_count;
    } catch (error) {
      console.warn("Não foi possível atualizar a métrica; omitindo:", key, error.message);
    }
  }
  const content = "window.PORTFOLIO_GITHUB = " + JSON.stringify(out,null,1) + ";\n";
  const preview = path.join(ROOT,"dist/src/app/data/github-data.js");
  for (const file of [OUT,preview]) {
    if (file === preview && !fs.existsSync(path.dirname(file))) continue;
    const tmp = file + "." + process.pid + ".tmp";
    fs.writeFileSync(tmp, content);
    fs.renameSync(tmp, file);
  }
  console.log(`✔ GitHub: ${out.repos.length} repositórios, ${out.days.length} dias de atividade`);
}
main().catch((e) => { process.exitCode = 1; console.warn("Aviso: não consegui atualizar os dados do GitHub (", e.message, "). Mantendo o arquivo atual."); });

