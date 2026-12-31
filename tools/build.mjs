#!/usr/bin/env node
/* Gerador do portfólio. Sem dependências.
 *
 *   node tools/build.mjs           gera a pasta dist/
 *   node tools/build.mjs --serve   gera e abre em http://127.0.0.1:8765
 *
 * Lê os arquivos de dados em src/app/data/ e escreve:
 *   dist/index.html                       página inicial com todo o conteúdo no HTML (SEO)
 *   dist/projetos/<id>/index.html         uma página por projeto (estudo de caso)
 *   dist/sitemap.xml, robots.txt          para buscadores
 *   dist/llms.txt, portfolio.md           para leitura por IA
 *   dist/resume.json                      currículo no formato JSON Resume
 *   dist/manifest.webmanifest, 404.html
 * Você edita só os dados e os templates. O site publicado é HTML, CSS e JS puros.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import http from "node:http";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "dist");
const NOW = new Date().toISOString().slice(0, 10);

/* ---------------------------------------------------------------- idiomas e dados */
const LANGS = {
  pt: { code: "pt", html: "pt-BR", og: "pt_BR", root: "", dir: "projetos", suffix: "" },
  en: { code: "en", html: "en", og: "en_US", root: "en/", dir: "projects", suffix: ".en" }
};
const DATA_FILES = ["index.js", "site.js", "projects-extra.js", "certificates.js", "recommendations.js", "github-data.js", "i18n-en.js"];
let LANG, W, D, SITE, CERTS, RAR, RECS, GH, O, allSkills, person, projects, realProjects, BASE_URL;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const abs = (p) => BASE_URL + "/" + String(p).replace(/^\//, "");
const EN = () => LANG.code === "en";
const T = (s) => (EN() ? W.PortfolioI18n.translateText(s, "en") : s);
const I18N_SRC = fs.readFileSync(path.join(ROOT, "src/shared/lib/i18n.js"), "utf8");

function setLang(code) {
  LANG = LANGS[code];
  const ctx = vm.createContext({ window: {} });
  for (const f of DATA_FILES) vm.runInContext(fs.readFileSync(path.join(ROOT, "src/app/data", f), "utf8"), ctx, { filename: f });
  vm.runInContext(I18N_SRC, ctx, { filename: "i18n.js" });
  W = ctx.window;
  if (EN()) W.PortfolioI18n.applyData("en", W);
  W.PORTFOLIO_LANG = code;
  vm.runInContext(fs.readFileSync(path.join(ROOT, "src/app/data/media.js"), "utf8"), ctx, {filename:"media.js"});
  D = W.PORTFOLIO_DATA; SITE = W.PORTFOLIO_SITE; CERTS = W.PORTFOLIO_CERTIFICATES; RAR = W.PORTFOLIO_RARITIES;
  RECS = W.PORTFOLIO_RECS || []; GH = W.PORTFOLIO_GITHUB; O = D.owner;
  // Vercel supplies the deployment hostname during its build.
  const vercelHost = process.env.VERCEL_ENV === "production"
    ? (process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL)
    : process.env.VERCEL_URL;
  if (process.env.VERCEL && vercelHost) SITE.url = "https://" + vercelHost;
  BASE_URL = SITE.url.replace(/\/$/, "");
  allSkills = Object.values(D.skills).flat();
  projects = D.projects;
  realProjects = projects.filter((p) => !p.example);
  person = {
    "@context": "https://schema.org", "@type": "Person", "@id": abs("#person"),
    name: O.name, givenName: "Breno", familyName: "Oliveira", jobTitle: O.role,
    description: `${O.bio} ${O.bioLong}`, url: abs(""), image: abs(O.photo), email: O.email,
    address: { "@type": "PostalAddress", addressLocality: "Santo André", addressRegion: "SP", addressCountry: "BR" },
    sameAs: D.social.map((s) => s.url), knowsAbout: allSkills, knowsLanguage: ["pt-BR", "en"],
    alumniOf: { "@type": "EducationalOrganization", name: "SENAI A. Jacob Lafer", address: { "@type": "PostalAddress", addressLocality: "Santo André", addressRegion: "SP", addressCountry: "BR" } },
    seeks: { "@type": "Demand", name: EN() ? "Junior role in software development" : "Vaga júnior em desenvolvimento de software" }
  };
}
setLang("pt");

const BADGE = { noai: "No AI", team: "TCC em equipe", dev: "Em desenvolvimento", live: "Operando no mercado", academic: "Projeto acadêmico", personal: "Projeto pessoal", course: "Projeto de curso" };
const KIND = { hosted: "Hospedagem prevista", playground: "Rode no navegador", repo: "Repositório" };
const jsonLd = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;
const trunc = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…");
const slugList = (a) => (a || []).join(", ");

/* ---------------------------------------------------------------- utilitários de página */
function headTags({ title, description, canonicalPath, image, imageAlt, type = "website", extra = "", prefix = "", ld = [], alt = null }) {
  const url = abs(canonicalPath);
  const img = abs(image);
  return [
    `<meta charset="utf-8">`.replace(/.*/, ""), // charset já está no template
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    SITE.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(SITE.googleSiteVerification)}">` : "",
    `<meta name="author" content="${esc(O.name)}">`,
    extra.includes('name="robots"') ? "" : `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">`,
    `<meta name="theme-color" content="${SITE.themeColor}">`,
    `<meta name="color-scheme" content="dark">`,
    `<link rel="canonical" href="${url}">`,
    ...(alt ? [`<link rel="alternate" hreflang="pt-BR" href="${alt.pt}">`, `<link rel="alternate" hreflang="en" href="${alt.en}">`, `<link rel="alternate" hreflang="x-default" href="${alt.en}">`] : []),
    `<link rel="alternate" type="text/markdown" href="${abs("portfolio" + LANG.suffix + ".md")}" title="${EN() ? "Portfolio in plain text" : "Portfólio em texto simples"}">`,
    `<link rel="alternate" type="application/json" href="${abs("resume" + LANG.suffix + ".json")}" title="${EN() ? "Résumé (JSON Resume)" : "Currículo (JSON Resume)"}">`,
    `<link rel="icon" href="${prefix}favicon.svg" type="image/svg+xml">`,
    `<link rel="icon" href="${prefix}assets/icons/icon-192.png" sizes="192x192" type="image/png">`,
    `<link rel="apple-touch-icon" href="${prefix}assets/icons/apple-touch-icon.png">`,
    `<link rel="manifest" href="${prefix}manifest.webmanifest">`,
    `<meta property="og:site_name" content="${esc(SITE.siteName)}">`,
    `<meta property="og:locale" content="${LANG.og}">`,
    EN() ? `<meta property="og:locale:alternate" content="pt_BR">` : `<meta property="og:locale:alternate" content="en_US">`,
    `<meta property="og:type" content="${type}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${img}">`,
    `<meta property="og:image:secure_url" content="${img}">`,
    `<meta property="og:image:type" content="image/png">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(imageAlt || title)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${esc(description)}">`,
    `<meta name="twitter:image" content="${img}">`,
    `<meta name="twitter:image:alt" content="${esc(imageAlt || title)}">`,
    extra,
    ...ld.map(jsonLd)
  ].filter(Boolean).join("\n  ");
}

/* Reescreve caminhos relativos (src/, assets/, favicon…) conforme a profundidade da página. */
function withPrefix(html, prefix) {
  if (!prefix) return html;
  return html.replace(/(\s(?:src|href|poster|data-src)=")((?:src|assets|favicon|manifest)[^"]*)"/g, `$1${prefix}$2"`);
}
function shellLinks(html, prefix) {
  return html.replace(/href="#(inicio|sobre|trajetoria|projetos|certificados|recomendacoes|contato|curriculo)"/g, `href="${prefix}#$1"`);
}

/* Redireciona na primeira visita pelo idioma do navegador: português fica, inglês vai para inglês,
   qualquer outro idioma vai para inglês. Robôs de busca e de prévia nunca são redirecionados. */
function redirectScript(here, altRel) {
  return `<script>(function(){try{var ua=navigator.userAgent||"";if(/bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|linkedin|lighthouse|headless|prerender|gtmetrix/i.test(ua))return;
var q=location.search;if(q.indexOf("nolang")>-1)return;var want=localStorage.getItem("lang");
if(!want){var L=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||"en"];want="en";
for(var i=0;i<L.length;i++){var c=String(L[i]).toLowerCase();if(c.indexOf("pt")===0){want="pt";break}if(c.indexOf("en")===0){want="en";break}}}
if(want!=="${here}")location.replace(${JSON.stringify(altRel)}+q+location.hash)}catch(e){}})()</script>`;
}
const langSwitch = (href) => EN()
  ? `<a class="lang-sw" href="${href}" hreflang="pt-BR" lang="pt-BR" data-setlang="pt">Português</a>`
  : `<a class="lang-sw" href="${href}" hreflang="en" lang="en" data-setlang="en">English</a>`;
const langScripts = (rp) => EN()
  ? `<script src="${rp}src/app/data/i18n-en.js?v=projects6" defer></script>\n  <script src="${rp}src/shared/lib/i18n.js" defer></script>` : "";
const langGlobals = (rp) => `<script>window.PORTFOLIO_BASE=${JSON.stringify(rp)};window.PORTFOLIO_LANG="${LANG.code}";window.PORTFOLIO_PROJ="${LANG.dir}"</script>`;

const write = (rel, data) => {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, data);
};
const copyDir = (rel) => fs.cpSync(path.join(ROOT, rel), path.join(OUT, rel), { recursive: true });

/* ---------------------------------------------------------------- conteúdo para SSR */
const projUrl = (p) => `${LANG.root}${LANG.dir}/${p.id}/`;
const projRel = (p) => `${LANG.dir}/${p.id}/`;

function ssrSkills() {
  const en = EN();
  const tags = new Set(realProjects.flatMap(p => p.tags));
  // Keep similar-sized categories together in both visual and keyboard order.
  const order = ["languages", "frameworks", "database", "security", "frontend", "devops",
    "libraries", "architecture", "ai", "devices"];
  const keys = [...new Set([...order, ...Object.keys(D.skills)])].filter(key => D.skills[key]);
  const cards = keys.map(key => {
    const list = D.skills[key];
    const info = D.skillDetails[key];
    const project = realProjects.find(p => p.id === info.project);
    const title = D.skillCategories[key];
    return `<article class="bento-card is-in${key === "languages" ? " is-light" : ""}" data-key="${key}">
      <h4>${esc(title)}<small>${String(list.length).padStart(2,"0")}</small></h4>
      <ul class="chips">${list.map(t => `<li class="skill-pill${tags.has(t) && t.length > 2 ? " chip" : ""}" data-tech="${esc(t)}">${esc(t)}</li>`).join("")}</ul>
      <details><summary>${en ? "How I use it" : "Como uso"}<span class="sr-only"> · ${esc(title)}</span></summary>
        <p>${esc(en ? info.en : info.pt)}</p>
        ${project ? `<a href="${projRel(project)}">${en ? "View project" : "Ver projeto"} · ${esc(project.title)} ↗</a>` : ""}
      </details>
    </article>`;
  }).join("");
  const search = en ? "Find a technology" : "Buscar tecnologia";
  return `<div class="tech-head"><h3 id="tech-title">${en ? "Tech stack" : "Ferramentas"}</h3>
    <input type="search" hidden placeholder="${search}" aria-label="${search}" aria-controls="bento"></div>
    <p class="tech-result" role="status"></p>
    <div class="bento" id="bento">${cards}
      <article class="bento-card"><h4>${esc(D.polyglot.title)}</h4><div>${D.polyglot.languages.map(l=>`<div class="lang-row"><b>${esc(l.name)}</b><span>${esc(l.level)}</span></div>`).join("")}</div></article>
      <article class="bento-card now"><h4>${en ? "Current focus" : "Agora"}<i class="dot-live"></i></h4>
      <ul class="now-list"><li>${en ? "Seeking my first development role" : "Procurando a primeira vaga em desenvolvimento"}</li><li>${en ? "Improving Zenith" : "Aprimorando o Zenith"}</li><li>${en ? "Planning Nexly’s market launch" : "Planejando a entrada do Nexly no mercado"}</li></ul></article>
    </div>`;
}
function ssrStats() {
  return W.PORTFOLIO_METRICS(D, GH, EN()).map((s) => `<div class="stat is-in"><b>${s.value == null ? "—" : esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("");
}
function ssrTimeline() {
  const w = D.timeline.map((t) => `<li class="tl-item is-in"><article class="tl-card"><header><span class="tl-type">${t.type === "goal" ? "Objetivo" : "Experiência"}</span><time>${esc(t.period)}</time></header><h3>${esc(t.company)}</h3><p class="tl-role">${esc(t.role)}</p><p class="tl-desc">${esc(t.desc)}</p>${t.achievements ? `<ul>${t.achievements.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : ""}</article></li>`);
  const e = D.education.map((x) => `<li class="tl-item is-in"><article class="tl-card"><header><span class="tl-type">${x.combined ? "Experiência e formação" : "Formação"}</span><time>${esc(x.year)}</time></header><h3>${esc(x.school)}</h3><p class="tl-role">${esc(x.title)}</p><p class="tl-desc">${esc(x.description)}</p></article></li>`);
  return w.concat(e).join("");
}
function ssrRecs() {
  const real = RECS.filter((r) => !r.example);
  return real.map((r) => `<figure class="rec"><blockquote><p>${esc(r.text)}</p></blockquote><figcaption><span class="rec-who"><b>${esc(r.name)}</b><small>${esc(r.role)}${r.org ? " · " + esc(r.org) : ""}</small></span></figcaption></figure>`).join("");
}
function ssrGithub() {
  const user = O.github.split("/").pop();
  return `<p>${EN() ? "GitHub profile" : "Perfil no GitHub"}: <a href="${esc(O.github)}">@${esc(user)}</a>. ${EN() ? "Repositories" : "Repositórios"}: ${esc(projects.filter((p) => p.github).map((p) => p.title).join(", "))}.</p>`;
}
function ssrProjects() {
  return `<ul class="ssr-list">${realProjects.map((p) =>
    `<li><h3><a href="${projRel(p)}">${esc(p.title)}</a></h3><p>${esc(p.desc)}</p><p>${T("Tecnologias")}: ${esc(slugList(p.tags))}. ${p.year ? T("Ano") + ": " + p.year + "." : ""}</p></li>`).join("")}</ul>`;
}
function ssrCerts() {
  return `<ul class="ssr-list">${CERTS.filter((c) => !c.example).map((c) =>
    `<li><h3>${esc(c.title)} · ${esc(c.school)}</h3><p>${esc(c.summary)}</p><p>${c.learned.length ? T("O que aprendi") + ": " + esc(slugList(c.learned)) + ". " : ""}${EN() ? "Rarity" : "Raridade"}: ${esc(RAR[c.rarity].label)}.</p></li>`).join("")}</ul>`;
}

/* ---------------------------------------------------------------- home */
const homeTpl = fs.readFileSync(path.join(ROOT, "src/templates/home.html"), "utf8");

const homeTitle = () => (EN() ? `${O.name} · ${O.role} in Santo André, Brazil` : `${O.name} · ${O.role} em Santo André, SP`);
const homeDesc = () => trunc(EN()
  ? `${O.name}, full stack developer in Santo André, Brazil. SENAI graduate focused on REST APIs, NestJS and TypeScript. See projects, certificates and get in touch.`
  : `${O.name}, desenvolvedor full stack em Santo André, SP. Técnico pelo SENAI com foco em APIs REST, NestJS e TypeScript. Veja projetos, certificados e fale comigo.`, 158);

function buildHome() {
  const rp = EN() ? "../" : "";
  const altRel = EN() ? "../" : "en/";
  const alt = { pt: abs(""), en: abs("en/") };
  const ld = [
    person,
    { "@context": "https://schema.org", "@type": "WebSite", "@id": abs("#website"), url: abs(""), name: SITE.siteName, inLanguage: LANG.html, author: { "@id": abs("#person") } },
    { "@context": "https://schema.org", "@type": "ProfilePage", "@id": abs("#profile"), url: abs(LANG.root), name: homeTitle(), dateModified: NOW, inLanguage: LANG.html, mainEntity: { "@id": abs("#person") } },
    {
      "@context": "https://schema.org", "@type": "ItemList", name: EN() ? "Projects by Breno J. Oliveira" : "Projetos de Breno J. Oliveira",
      itemListElement: realProjects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(projUrl(p)), name: p.title }))
    }
  ];
  let html = homeTpl.replace('<html lang="pt-BR">', `<html lang="${LANG.html}">`);
  const head = headTags({ title: homeTitle(), description: homeDesc(), canonicalPath: LANG.root, image: "assets/og/home.png", imageAlt: `${O.name}, ${O.role}`, ld, prefix: rp, alt });
  html = html.replace("<!--@head-->", head + "\n  " + langGlobals(rp) + "\n  " + redirectScript(LANG.code, altRel));
  html = html.replace("<!--@i18n-->", langScripts(rp)).replace(/<!--@langswitch-->/g, langSwitch(altRel));
  html = html.replace("<!--@year-->", String(new Date().getFullYear()))
    .replaceAll("<!--@end-mail-->", esc(O.email))
    .replace("<!--@social-label-->", EN() ? "Social links" : "Redes sociais")
    .replace("<!--@end-social-->", D.social.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)} <span aria-hidden="true">↗</span></a>`).join(""))
    .replace("<!--@footer-label-->", EN() ? "Footer" : "Rodapé")
    .replace("<!--@ssr:bento-->", ssrSkills())
    .replace("<!--@ssr:stats-->", ssrStats())
    .replace("<!--@ssr:timeline-->", ssrTimeline())
    .replace("<!--@ssr:recs-->", ssrRecs())
    .replace("<!--@ssr:github-->", ssrGithub())
    .replace("<!--@ssr:projects-->", ssrProjects())
    .replace("<!--@ssr:certs-->", ssrCerts())
    .replace("<!--@scripts-->", analyticsTag() + `\n  <script>document.addEventListener("click",function(e){var a=e.target.closest("[data-setlang]");if(a)try{localStorage.setItem("lang",a.dataset.setlang)}catch(_){}})</script>`);
  html = html.replace(/<!--@shell:(start|end)-->\n?/g, "");
  html = withPrefix(html, rp);
  if (EN()) html = W.PortfolioI18n.translateHtml(html, "en");
  write(`${LANG.root}index.html`, html);
}

function analyticsTag() {
  const g = SITE.analytics && SITE.analytics.goatcounter;
  return g ? `<script data-goatcounter="https://${esc(g)}.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>` : "";
}

/* ---------------------------------------------------------------- páginas de projeto */
function shellOf(tpl) {
  const m = tpl.match(/<!--@shell:start-->([\s\S]*?)<!--@shell:end-->/);
  return m ? m[1] : "";
}
const SHELL = shellOf(homeTpl);

function paragraphs(text) {
  return String(text || "").split(/\n{2,}/).map((t) => t.trim()).filter(Boolean);
}

function projectPage(p, idx) {
  const prefix = "../../"; // até a página inicial do idioma
  const rp = EN() ? "../../../" : "../../"; // até a raiz do site (assets, src)
  const altRel = EN() ? `../../../projetos/${p.id}/` : `../../en/projects/${p.id}/`;
  const alt = { pt: abs(`projetos/${p.id}/`), en: abs(`en/projects/${p.id}/`) };
  const title = `${p.title} · ${p.categoryLabel} | ${O.name}`;
  const description = trunc(EN() ? `${p.desc} Technologies: ${slugList(p.tags.slice(0, 6))}. Project by ${O.name}.` : `${p.desc} Tecnologias: ${slugList(p.tags.slice(0, 6))}. Projeto de ${O.name}.`, 158);
  const preview = `assets/og/${p.id}.png`;
  const imgRel = fs.existsSync(path.join(ROOT, preview)) ? preview : "assets/og/home.png";
  const noindex = p.example ? '<meta name="robots" content="noindex, follow">' : "";
  const c = p.case || {};
  const next = projects[(idx + 1) % projects.length];
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const gallery = (p.gallery && p.gallery.length ? p.gallery : p.cover ? [p.cover] : []);
  const live = p.live && (p.demo || p.hostPath);
  const longP = paragraphs(p.longDesc);

  const ld = [
    person,
    {
      "@context": "https://schema.org", "@type": p.kind === "playground" || p.kind === "repo" ? "SoftwareSourceCode" : "CreativeWork",
      "@id": abs(projUrl(p) + "#project"), name: p.title, description: p.desc, url: abs(projUrl(p)),
      image: p.cover ? abs(p.cover) : abs("assets/og/home.png"), keywords: p.tags.join(", "), inLanguage: LANG.html,
      author: { "@id": abs("#person") }, creator: { "@id": abs("#person") },
      ...(p.year ? { dateCreated: String(p.year) } : {}),
      ...(p.github ? { codeRepository: p.github, sameAs: [p.github] } : {}),
      ...(p.kind !== "hosted" ? { programmingLanguage: p.tags.filter((t) => /python|javascript|typescript|php|html|css/i.test(t)) } : {}),
      isPartOf: { "@id": abs("#website") }
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: EN() ? "Home" : "Início", item: abs(LANG.root) },
        { "@type": "ListItem", position: 2, name: EN() ? "Projects" : "Projetos", item: abs(LANG.root + "#projetos") },
        { "@type": "ListItem", position: 3, name: p.title, item: abs(projUrl(p)) }
      ]
    }
  ];

  const facts = [
    ["Tipo", p.publicUrl ? (EN() ? "Website" : "Aplicação web") : KIND[p.kind]], ["Categoria", p.categoryLabel], p.start ? [EN() ? "Period" : "Período", [p.start, ...(p.start === p.end ? [] : [p.end])].map(value => value ? new Intl.DateTimeFormat(EN() ? "en" : "pt-BR", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(value + "-01")) : EN() ? "Present" : "Atual").join(" – ")] : p.year ? ["Ano", p.year] : null, p.status ? ["Situação", p.status] : null,
    c.role ? ["Meu papel", c.role] : null, c.team ? ["Equipe", c.team] : null
  ].filter(Boolean);

  const sections = [];
  if (c.problem) sections.push(["O problema", [c.problem]]);
  if (c.solution) sections.push(["A solução", [c.solution]]);
  if (!sections.length && longP.length) sections.push(["Sobre o projeto", longP]);
  else if (longP.length && c.problem) sections.push(["Contexto", longP]);
  if (c.decisions && c.decisions.length) sections.push(["Decisões técnicas", c.decisions, true]);
  if (c.result) sections.push(["Resultado", [c.result]]);

  const actions = [];
  if (p.kind === "playground") actions.push(`<button type="button" class="btn btn--solid" data-play="${esc(p.id)}">Abrir e executar</button>`);
  if (p.featured || p.previewDemo) actions.push(`<a class="btn btn--solid" href="../../?demo=${esc(p.id)}#projetos">${EN() ? "Try demo" : "Abrir demo"}</a>`);
  if (p.publicUrl) actions.push(`<a class="btn" target="_blank" rel="noopener" href="${esc(p.publicUrl)}">${EN() ? "Visit website" : "Acessar plataforma"}</a>`);
  if (!p.featured && p.kind === "hosted") actions.push(live ? `<a class="btn btn--solid" href="${esc(p.demo || rp + p.hostPath)}" target="_blank" rel="noopener">Abrir demo</a>` : `<span class="btn btn--soon" aria-disabled="true">Demo em breve</span>`);
  if (p.github) actions.push(`<a class="btn${p.kind === "repo" ? " btn--solid" : ""}" href="${esc(p.github)}" target="_blank" rel="noopener">Ver código no GitHub</a>`);

  const codeBlock = p.playground
    ? `<section class="case-sec"><h2>Código</h2>${p.playground.files.map((f) => `<details class="case-code"><summary>${esc(f.name)}</summary><pre><code>${esc(f.code)}</code></pre></details>`).join("")}</section>` : "";

  const frame = gallery.length ? `
      <div class="case-frame" data-reveal="fade">
        <div class="mock mock--browser"><div class="mock-bar"><i></i><i></i><i></i><span>${esc(p.hostPath ? p.hostPath.replace(/\/$/, "") : p.id)}</span></div>
          <div class="mock-view" style="view-transition-name:vt-${esc(p.id)}"><img src="${esc(gallery[0])}" alt="Tela do projeto ${esc(p.title)}" width="1440" height="900" fetchpriority="high"></div></div>
      </div>` : "";
  const gal = gallery.length > 1 ? `<section class="case-sec"><h2>Telas</h2><div class="case-gal">${gallery.map((g, i) => `<figure class="mock mock--browser"><div class="mock-bar"><i></i><i></i><i></i></div><div class="mock-view"><img src="${esc(g)}" alt="${esc((p.galleryLabels && p.galleryLabels[i]) || "Tela " + (i + 1) + " de " + p.title)}" loading="lazy" width="1440" height="900"></div>${p.galleryLabels && p.galleryLabels[i] ? `<figcaption>${esc(p.galleryLabels[i])}</figcaption>` : ""}</figure>`).join("")}</div></section>` : "";

  const body = `
  <main id="main" class="case" tabindex="-1">
    <section class="wrap case-hero">
      <nav class="crumbs" aria-label="Você está em"><a href="${prefix}">Início</a><span>/</span><a href="${prefix}#projetos">Projetos</a><span>/</span><span aria-current="page">${esc(p.title)}</span></nav>
      <div class="case-badges"><span class="kind kind--${p.kind}">${esc(KIND[p.kind])}</span>${p.example ? '<span class="kind">exemplo</span>' : ""}${(p.badges || []).map((b) => `<span class="badge badge--${b}">${esc(BADGE[b] || b)}</span>`).join("")}</div>
      <h1 class="case-title" data-reveal="line"><span class="line"><span>${esc(p.title)}</span></span></h1>
      <p class="case-lead" data-reveal data-d="200">${esc(p.desc)}</p>
      <div class="case-actions" data-reveal data-d="300">${actions.join("")}</div>
    </section>
    <section class="wrap">${frame}</section>
    <section class="wrap case-grid">
      <aside class="case-facts" data-reveal><dl>${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        <div><p class="facts-t">Tecnologias</p><ul class="p-tags">${p.tags.map((t) => `<li><a href="${prefix}?q=${encodeURIComponent(t)}#projetos">${esc(t)}</a></li>`).join("")}</ul></div></aside>
      <div class="case-main">
        ${sections.map(([h, items, list], i) => `<section class="case-sec" data-reveal data-d="${i * 60}"><h2>${esc(h)}</h2>${list ? `<ul class="case-list">${items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : items.map((t) => `<p>${esc(t)}</p>`).join("")}</section>`).join("")}
        ${c.problem ? "" : `<p class="case-note" data-reveal>Estudo de caso completo, com problema, decisões e resultado, em breve.</p>`}
        ${codeBlock}${gal}
      </div>
    </section>
    <section class="wrap case-next" data-reveal>
      <a href="${prefix}${projRel(prev)}" class="cn cn--prev"><small>Anterior</small><span>${esc(prev.title)}</span></a>
      <a href="${prefix}${projRel(next)}" class="cn cn--next"><small>Próximo</small><span>${esc(next.title)}</span></a>
    </section>
    <footer class="site-footer"><div class="wrap footer-row"><span>© ${new Date().getFullYear()} ${esc(O.name)}</span><a href="${prefix}">← Voltar ao portfólio</a><a href="${prefix}#contato">Falar comigo</a>${langSwitch(altRel)}</div></footer>
  </main>
  <dialog class="play-modal" id="play-modal" aria-labelledby="pg-title"></dialog>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;

  const scripts = ["index.js", "site.js", "projects-extra.js"].map((f) => `<script src="src/app/data/${f}" defer></script>`).join("\n  ");
  const page = `<!doctype html>
<html lang="${LANG.html}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${headTags({ title, description, canonicalPath: projUrl(p), image: imgRel, imageAlt: EN() ? `${p.title}, a project by ${O.name}` : `${p.title}, projeto de ${O.name}`, type: "article", prefix: rp, ld, extra: noindex, alt })}
  ${langGlobals(rp)}
  ${redirectScript(LANG.code, altRel)}
  <link rel="preload" href="assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="src/app/styles/main.css?v=mono2">
  <link rel="stylesheet" href="src/app/styles/projects.css">
  <link rel="stylesheet" href="src/app/styles/shell.css">
  <link rel="stylesheet" href="src/app/styles/features.css?v=mono2">
  <link rel="stylesheet" href="src/app/styles/case.css?v=mono2">
  <link rel="stylesheet" href="src/app/styles/responsive.css?v=rev3">
  ${scripts}
  ${langScripts(rp)}
  <script src="src/shared/lib/render.js?v=rev3" defer></script>
  <script src="src/features/projects/playground.js" defer></script>
  <script src="src/shared/lib/track.js" defer></script>
  <script src="src/shared/lib/motion.js?v=rev3" defer></script>
  ${analyticsTag()}
</head>
<body class="page-case">
  <a class="skip-link" href="#main">Pular para o conteúdo</a>
  <div class="bg-grid" aria-hidden="true"></div><div class="bg-glow" aria-hidden="true"></div><div class="grain" aria-hidden="true"></div>
  <div class="cursor" id="cursor" aria-hidden="true"><span></span></div>
  ${shellLinks(SHELL, prefix).replace(/<!--@langswitch-->/g, langSwitch(altRel))}
  ${body}
</body>
</html>`;
  let out = withPrefix(page, rp);
  if (EN()) out = W.PortfolioI18n.translateHtml(out, "en");
  write(`${projUrl(p)}index.html`, out);
}

/* ---------------------------------------------------------------- arquivos para buscadores e IA */
function sitemap() {
  const pages = [{ pt: "", en: "en/", pri: "1.0", ch: "weekly" }, ...realProjects.map((p) => ({ pt: `projetos/${p.id}/`, en: `en/projects/${p.id}/`, pri: p.featured ? "0.9" : "0.6", ch: "monthly" }))];
  const entry = (loc, u) => `  <url><loc>${abs(loc)}</loc><lastmod>${NOW}</lastmod><changefreq>${u.ch}</changefreq><priority>${u.pri}</priority>
    <xhtml:link rel="alternate" hreflang="pt-BR" href="${abs(u.pt)}"/><xhtml:link rel="alternate" hreflang="en" href="${abs(u.en)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${abs(u.en)}"/></url>`;
  write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pages.map((u) => entry(u.pt, u) + "\n" + entry(u.en, u)).join("\n")}\n</urlset>\n`);
}
function robots() {
  write("robots.txt", `# Todos os rastreadores, incluindo os de IA, são bem-vindos.\nUser-agent: *\nAllow: /\n\nSitemap: ${abs("sitemap.xml")}\n\n# Versões em texto simples para leitura por IA:\n#   ${abs("llms.txt")}\n#   ${abs("portfolio.md")}\n#   ${abs("resume.json")}\n#   ${abs("portfolio.en.md")}\n#   ${abs("resume.en.json")}\n`);
}
function manifest() {
  write("manifest.webmanifest", JSON.stringify({
    name: SITE.siteName + " · Portfólio", short_name: "Breno J.O.", description: homeDesc(), start_url: "./", display: "standalone",
    background_color: SITE.themeColor, theme_color: SITE.themeColor, lang: "pt-BR",
    icons: [{ src: "assets/icons/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "assets/icons/icon-512.png", sizes: "512x512", type: "image/png" }]
  }, null, 2));
}
function notFound() {
  write("404.html", `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Página não encontrada · ${esc(O.name)}</title>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:18px;text-align:center;background:#09090a;color:#f4f4f5;font-family:system-ui,sans-serif}h1{font-size:clamp(80px,22vw,220px);margin:0;letter-spacing:-.08em;line-height:.9}a{color:#09090a;background:#fff;padding:14px 26px;border-radius:999px;text-decoration:none;font-weight:600;justify-self:center}p{color:#a0a0a9;margin:0}</style></head>
<body><h1>404</h1><p>Essa página não existe ou foi movida.</p><a href="${abs("")}">Voltar ao portfólio</a></body></html>`);
}

const monthMap = { jan: "01", fev: "02", mar: "03", abr: "04", mai: "05", jun: "06", jul: "07", ago: "08", set: "09", out: "10", nov: "11", dez: "12" };
function isoDate(str, fallback) {
  const m = String(str).match(/(?:([A-Za-zçÇ]{3})\/)?(\d{4})/);
  if (!m) return fallback;
  return m[1] && monthMap[m[1].toLowerCase()] ? `${m[2]}-${monthMap[m[1].toLowerCase()]}` : m[2];
}

function resumeJson() {
  const r = {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: O.name, label: O.role, image: abs(O.photo), email: O.email, url: abs(""), summary: `${O.bio} ${O.bioLong}`,
      location: { city: "Santo André", region: "SP", countryCode: "BR" },
      profiles: D.social.map((s) => ({ network: s.name, url: s.url }))
    },
    work: D.timeline.filter(t => t.type !== "goal").map((t) => {
      const [name, ...rest] = String(t.company).split(" · ");
      const [start, end] = String(t.period).split(/\s*[–·]\s*/);
      return { name, position: t.role, summary: t.desc, highlights: t.achievements || [], startDate: isoDate(t.period, ""), ...(t.current ? {} : { endDate: isoDate(end || "", "") }) };
    }),
    education: D.education.map((e) => ({ institution: e.school, area: e.title, studyType: /médio|high school/i.test(e.title) ? "Ensino Médio" : "Técnico", startDate: isoDate(e.year, ""), summary: e.description })),
    skills: Object.entries(D.skills).map(([k, v]) => ({ name: D.skillCategories[k] || k, keywords: v })),
    languages: (D.polyglot ? D.polyglot.languages : []).map((l) => ({ language: l.name, fluency: l.level })),
    projects: realProjects.map((p) => ({ name: p.title, description: p.desc, url: abs(projUrl(p)), keywords: p.tags, ...(p.year ? { startDate: p.start || String(p.year), ...(p.end ? { endDate: p.end } : {}) } : {}) })),
    certificates: CERTS.filter((c) => !c.example && c.status === "done").map((c) => ({ name: c.title, issuer: c.school, date: isoDate(c.period, ""), ...(c.link ? { url: c.link } : {}) })),
    meta: { canonical: abs(`resume${LANG.suffix}.json`), version: "v1.0.0", lastModified: NOW }
  };
  write(`resume${LANG.suffix}.json`, JSON.stringify(r, null, 2));
}

function portfolioMd() {
  const L = [];
  L.push(`# ${O.name}`, "", `**${O.role}** · ${O.location}`, "", O.bio, "", O.bioLong, "",
    `- Site: ${abs("")}`, `- E-mail: ${O.email}`, ...D.social.map((s) => `- ${s.name}: ${s.url}`), "- Disponível para: vaga júnior em desenvolvimento de software", "");
  L.push("## Tecnologias", "");
  for (const [k, v] of Object.entries(D.skills)) L.push(`- **${D.skillCategories[k] || k}:** ${v.join(", ")}`);
  L.push("", "## Experiência", "");
  for (const t of D.timeline.filter(t => t.type !== "goal")) { L.push(`### ${t.role}, ${t.company} (${t.period})`, "", t.desc, ""); if (t.achievements) L.push(...t.achievements.map((a) => `- ${a}`), ""); }
  L.push("## Formação", "");
  for (const e of D.education) L.push(`- **${e.title}**, ${e.school} (${e.year}). ${e.description}`);
  L.push("", "## Projetos", "");
  for (const p of realProjects) {
    L.push(`### ${p.title}`, "", `${p.desc}`, "", `- Página: ${abs(projUrl(p))}`, `- Tecnologias: ${p.tags.join(", ")}`, `- Tipo: ${T(KIND[p.kind])}${p.year ? " · " + p.year : ""}`, ...(p.github ? [`- Código: ${p.github}`] : []), "");
    if (p.longDesc) L.push(...paragraphs(p.longDesc).flatMap((t) => [t, ""]));
  }
  L.push("## Certificados e cursos", "");
  for (const c of CERTS.filter((x) => !x.example)) L.push(`- **${c.title}**, ${c.school} (${c.period}, ${c.statusLabel || c.status}). ${c.learned.length ? "Aprendizados: " + c.learned.join(", ") + "." : ""}${c.example ? " [conteúdo de exemplo]" : ""}`);
  L.push("", "## Idiomas", "", ...((D.polyglot && D.polyglot.languages) || []).map((l) => `- ${l.name}: ${l.level}`), "");
  const headings = {"Tecnologias":"Technologies","Experiência":"Experience","Formação":"Education","Projetos":"Projects","Página":"Page","Tipo":"Type","Código":"Code","Certificados e cursos":"Certificates and courses","Aprendizados":"Skills","Idiomas":"Languages","Disponível para: vaga júnior em desenvolvimento de software":"Available for a junior software development role"};
  const markdown = L.join("\n");
  write(`portfolio${LANG.suffix}.md`, EN() ? markdown.replace(/Tecnologias|Experiência|Formação|Projetos|Página|Tipo|Código|Certificados e cursos|Aprendizados|Idiomas|Disponível para: vaga júnior em desenvolvimento de software/g, key => headings[key]) : markdown);
}

function llmsTxt() {
  const L = [
    `# ${O.name}`, "",
    `> ${O.role} em Santo André, SP, Brasil. ${O.bio} Busca vaga júnior em desenvolvimento de software.`, "",
    "Este site é o portfólio profissional. Todo o conteúdo está disponível em HTML, em texto simples (portfolio.md) e em JSON Resume (resume.json).", "",
    "## Portfólio completo", "",
    `- [Portfólio em texto simples](${abs("portfolio.md")}): bio, tecnologias, experiência, formação, projetos e certificados em um só arquivo`,
    `- [Currículo estruturado](${abs("resume.json")}): formato JSON Resume`,
    `- [Página inicial](${abs("")}): visão geral`, "",
    "## Projetos", "",
    ...realProjects.map((p) => `- [${p.title}](${abs(projUrl(p))}): ${p.desc}`), "",
    "## Contato", "",
    `- E-mail: ${O.email}`, ...D.social.map((s) => `- ${s.name}: ${s.url}`), "",
    "## English", "",
    `- [Portfolio (English home page)](${abs("en/")}): overview in English`,
    `- [Portfolio in plain text (English)](${abs("portfolio.en.md")}): bio, technologies, experience, education, projects and certificates in one file`,
    `- [Résumé, JSON Resume (English)](${abs("resume.en.json")})`, ""
  ];
  write("llms.txt", L.join("\n"));
}

/* ---------------------------------------------------------------- execução */
function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  ["assets", "src/app", "src/shared", "src/features"].forEach(copyDir);
  fs.cpSync(path.join(ROOT, "favicon.svg"), path.join(OUT, "favicon.svg"));
  fs.rmSync(path.join(OUT, "src/templates"), { recursive: true, force: true });
  for (const code of ["pt", "en"]) {
    setLang(code);
    buildHome();
    projects.forEach(projectPage);
    resumeJson(); portfolioMd();
  }
  setLang("pt");
  sitemap(); robots(); manifest(); notFound(); llmsTxt();
  console.log(`✔ dist/ gerado: 2 idiomas × (1 página inicial + ${projects.length} páginas de projeto)`);
}
build();
const { check } = await import("./check.mjs");
check({ advisory: true });

if (process.argv.includes("--serve")) {
  const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".md": "text/markdown; charset=utf-8", ".webmanifest": "application/manifest+json", ".pdf": "application/pdf" };
  http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split("?")[0]);
    let f = path.join(OUT, p);
    if (!f.startsWith(OUT)) { res.writeHead(403).end(); return; }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
    if (!fs.existsSync(f)) { res.writeHead(404, { "content-type": "text/html" }).end(fs.readFileSync(path.join(OUT, "404.html"))); return; }
    res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }).end(fs.readFileSync(f));
  }).listen(8765, "127.0.0.1", () => console.log("→ http://127.0.0.1:8765"));
}
