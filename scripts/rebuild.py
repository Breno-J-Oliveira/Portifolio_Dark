from pathlib import Path
from html import escape as e
import json
from rebuild_details import pages

ROOT = Path(__file__).resolve().parents[1]
URL = "https://breno-j-oliveira.github.io/Portifolio_Dark/"
SOURCE = (ROOT / "src/app/data/index.js").read_text(encoding="utf-8-sig")
DATA = json.JSONDecoder().raw_decode(SOURCE.split("window.PORTFOLIO_DATA = ", 1)[1])[0]
OWNER = DATA["owner"]
SOCIAL = {item["name"]: item["url"] for item in DATA["social"]}
NAV = {"index.html": "Início", "about.html": "Sobre", "projects.html": "Projetos",
       "contact.html": "Contato", "resume.html": "Currículo"}


def home():
    projects = {item["id"]: item for item in DATA["projects"]}
    lead = projects["nexly"]
    others = "".join(
        f'<a class="row work-row" href="projects.html#{p["id"]}"><div><h3>{e(p["title"])}</h3><p>{e(p["desc"])}</p></div>'
        f'<span class="work-stack">{e(" · ".join(p["tags"][:2]))}</span><span class="work-arrow" aria-hidden="true">→</span></a>'
        for p in (projects[key] for key in ("arqon", "nexusauth", "zenith"))
    )
    experience = "".join(
        f'<article class="row role"><p class="subdued">{e(t["period"])}</p><div><h3>{e(t["role"])}</h3><p>{e(t["company"])}</p><p>{e(t["desc"])}</p></div></article>'
        for t in DATA["timeline"][:2]
    )
    tags = "".join(f"<li>{tool}</li>" for tool in ("TypeScript", "React", "Next.js", "Node.js", "NestJS", "PostgreSQL", "PHP", "MySQL"))
    return f"""
<section class="hero" aria-labelledby="headline">
  <div class="hero-title">
    <h1 id="headline">{e(OWNER['name'])}<span>.</span></h1>
    <p class="hero-role">{e(OWNER['role'])} <span>·</span> Santo André, SP</p>
  </div>
  <div class="hero-copy">
    <p>Estudo Desenvolvimento de Sistemas no SENAI. Desenvolvo aplicações web, da interface ao banco de dados.</p>
    <p class="availability">Busco uma vaga júnior ou estágio.</p>
    <div class="actions"><a class="button" href="#projetos">Ver projetos</a><a href="resume.html">Ver currículo <span aria-hidden="true">↗</span></a></div>
    <nav class="hero-social" aria-label="Perfis profissionais"><a href="{e(SOCIAL['GitHub'])}">GitHub</a><a href="{e(SOCIAL['LinkedIn'])}">LinkedIn</a></nav>
  </div>
  <img class="portrait" src="{e(OWNER['photo'])}" alt="Retrato de Breno Oliveira" width="176" height="190" fetchpriority="high">
</section>
<section class="block" id="projetos">
  <div class="section-head"><h2>Projetos selecionados</h2><a href="projects.html">Ver todos →</a></div>
  <a class="lead-project" href="projects.html#nexly">
    <div class="lead-copy"><p class="subdued">TCC em equipe · Full Stack</p><h3>Nexly</h3>
      <p>Agenda, estoque e ponto de venda para pequenos negócios.</p>
      <p class="lead-role">Minha atuação inclui interface, integração com a API e priorização das entregas.</p>
      <span class="lead-cta">Explorar o projeto <span aria-hidden="true">→</span></span></div>
    <div class="lead-media"><img src="{e(lead['cover'])}" alt="Painel do Nexly com dados de demonstração" width="1440" height="900" loading="lazy"></div>
  </a>
  <div class="rows">{others}</div>
</section>
<section class="block" id="perfil">
  <div class="section-head"><h2>Sobre mim</h2><a href="about.html">Perfil completo →</a></div>
  <p>Além do TCC com a NexusTech, mantenho projetos pessoais de autenticação e produtividade. Minha experiência na Axtron.IO inclui organizar demandas e acompanhar entregas em equipe.</p>
</section>
<section class="block" id="tecnologias">
  <div class="section-head"><h2>Tecnologias que uso</h2><a href="about.html#tecnologias">Ver todas →</a></div>
  <ul class="tags">{tags}</ul>
</section>
<section class="block" id="experiencia">
  <div class="section-head"><h2>Experiência</h2><a href="about.html">Ver trajetória →</a></div>
  <div class="rows">{experience}</div>
</section>

<section class="block" id="contato">
  <div class="section-head"><h2>Contato</h2><a href="contact.html">Canais de contato →</a></div>
  <p>Quer conversar sobre uma oportunidade ou sobre algum projeto?</p>
  <div class="actions"><a class="button" href="mailto:{e(OWNER['email'])}">Enviar e-mail</a><a href="{e(SOCIAL['LinkedIn'])}">LinkedIn</a></div>
</section>"""


def shell(filename, title, description, content):
    active = "index.html" if filename == "galaxy.html" else filename
    canonical = URL + ("" if active == "index.html" else active)
    links = "".join(
        f'<a href="{href}"' + (' aria-current="page"' if href == active else "") + f">{label}</a>"
        for href, label in NAV.items()
    )
    profile = ""
    if active == "index.html":
        profile_data = {
            "@context": "https://schema.org", "@type": "ProfilePage", "url": URL,
            "mainEntity": {"@type": "Person", "name": OWNER["name"], "jobTitle": OWNER["role"],
                           "image": URL + OWNER["photo"], "sameAs": [SOCIAL["GitHub"], SOCIAL["LinkedIn"]]},
        }
        profile = '<script type="application/ld+json">' + json.dumps(profile_data, ensure_ascii=False).replace("<", "\\u003c") + '</script>'
    search_script = '<script src="src/pages/projects/model/rebuild-search.js" defer></script>' if active == "projects.html" else ""
    fallback = ""
    if filename == "404.html":
        profile = ""
    if active == "index.html":
        profile_data = {
            "@context": "https://schema.org", "@type": "ProfilePage", "url": URL,
            "mainEntity": {"@type": "Person", "name": OWNER["name"], "jobTitle": OWNER["role"],
                           "image": URL + OWNER["photo"], "sameAs": [SOCIAL["GitHub"], SOCIAL["LinkedIn"]]},
        }
        profile = '<script type="application/ld+json">' + json.dumps(profile_data, ensure_ascii=False).replace("<", "\\u003c") + '</script>'
    fallback = """<meta name="robots" content="noindex">
<script>if(location.hostname==="breno-j-oliveira.github.io"){const base=document.createElement("base");base.href="/Portifolio_Dark/";document.head.append(base);}</script>"""
    return f"""<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0a0a0b">
  <title>{e(title)} · Breno J. Oliveira</title>
  <meta name="description" content="{e(description)}">
  <link rel="canonical" href="{e(canonical)}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="{e(title)} · Breno J. Oliveira">
  <meta property="og:description" content="{e(description)}">
  <meta property="og:url" content="{e(canonical)}">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:image" content="{URL}assets/social-preview.png">
  <meta property="og:image:alt" content="Portfólio de Breno J. Oliveira">
  <meta name="twitter:card" content="summary_large_image">
{profile}
{fallback}
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="src/app/styles/rebuild.css">
  <script src="src/shared/lib/rebuild.js" defer></script>
{search_script}
</head>
<body>
  <a class="skip-link" href="#main">Pular para o conteúdo</a>
  <header class="site-header">
    <div class="frame header-inner">
      <a class="wordmark" href="index.html">breno<span>.</span></a>
      <nav class="site-nav" aria-label="Navegação principal">{links}</nav>
      <div class="progress" aria-hidden="true"></div>
    </div>
  </header>
  <main class="frame" id="main" tabindex="-1">{content}</main>
  <footer class="frame site-footer">
    <small>© 2026 Breno J. Oliveira</small>
    <nav aria-label="Redes e serviços"><a href="{e(SOCIAL['GitHub'])}">GitHub</a><a href="{e(SOCIAL['LinkedIn'])}">LinkedIn</a><a href="services.html">Serviços</a></nav>
  </footer>
</body>
</html>
"""


def main():
    content = pages(DATA)
    landing = ("Desenvolvedor Full Stack", "Portfólio de Breno J. Oliveira, desenvolvedor Full Stack em Santo André. Projetos, tecnologias, experiência e contato.", home())
    content.update({"index.html": landing, "galaxy.html": landing})
    for filename, page in content.items():
        (ROOT / filename).write_text(shell(filename, *page), encoding="utf-8")
    urls = [URL + ("" if name == "index.html" else name) for name in content if name not in {"galaxy.html", "404.html"}]
    sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    sitemap += "".join(f"  <url><loc>{e(url)}</loc></url>\n" for url in urls) + "</urlset>\n"
    (ROOT / "sitemap.xml").write_text(sitemap, encoding="utf-8")


if __name__ == "__main__":
    main()
