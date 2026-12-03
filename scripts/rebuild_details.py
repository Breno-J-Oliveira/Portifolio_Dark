"""Static content for the interior pages of Breno's portfolio."""

from html import escape as e


def link(url, label, *, button=False):
    style = ' class="button"' if button else ''
    return f'<a{style} href="{e(url)}">{e(label)}</a>'


def intro(title, text):
    return f'<header class="intro"><h1>{e(title)}</h1><p>{e(text)}</p></header>'


def block(title, content, anchor=""):
    target = f' id="{e(anchor)}"' if anchor else ""
    return f'<section class="block"{target}><h2>{e(title)}</h2>{content}</section>'


def tags(values):
    return '<ul class="tags">' + ''.join(f'<li>{e(x)}</li>' for x in values) + '</ul>'


def paragraphs(text):
    return ''.join(f'<p>{e(part)}</p>' for part in text.split('\n\n') if part)


def timeline(data):
    rows = []
    for t in data["timeline"]:
        achievements = ''.join(f'<li>{e(item)}</li>' for item in t["achievements"])
        rows.append(
            f'<article class="row role"><p class="subdued">{e(t["period"])}</p><div>'
            f'<h3>{e(t["role"])}</h3><p>{e(t["company"])}</p>'
            f'<p>{e(t["desc"])}</p><ul>{achievements}</ul></div></article>'
        )
    return block("Experiência e projetos em equipe", '<div class="rows">' + ''.join(rows) + '</div>')


def education(data):
    rows = ''.join(
        f'<article class="row"><h3>{e(item["title"])}</h3>'
        f'<p>{e(item["school"])}</p><p class="subdued">{e(item["year"])}</p></article>'
        for item in data["education"]
    )
    return block("Formação", f'<div class="rows">{rows}</div>')


def skills(data):
    rows = ''.join(
        f'<div class="skill-group"><h3>{e(data["skillCategories"][key])}</h3>{tags(items)}</div>'
        for key, items in data["skills"].items()
    )
    return block("Tecnologias que uso", f'<div class="skill-grid">{rows}</div>', "tecnologias")


def languages(data):
    rows = ''.join(
        f'<li class="row"><strong>{e(item["name"])}</strong> · {e(item["level"])}</li>'
        for item in data["polyglot"]["languages"]
    )
    return block("Idiomas", f'<ul class="rows">{rows}</ul>')


def nexly_case(timeline_entry):
    responsibilities = [item for item in timeline_entry["achievements"] if not item.startswith("Entrega")]
    delivery = next((item for item in timeline_entry["achievements"] if item.startswith("Entrega")), "")
    role_items = ''.join(f'<li>{e(item)}</li>' for item in responsibilities)
    delivery_note = f'{e(delivery)}. ' if delivery else ''
    return (
        '<dl class="case-facts"><dt>Questão</dt>'
        '<dd>Como reunir agenda, estoque e ponto de venda de um pequeno negócio?</dd>'
        f'<dt>Meu papel</dt><dd>{e(timeline_entry["role"])} na NexusTech. '
        f'<ul>{role_items}</ul></dd>'
        f'<dt>Entrega da equipe</dt><dd>{delivery_note}A interface passou a consumir a API '
        'para cadastrar, consultar, editar e excluir dados persistidos em PostgreSQL.</dd></dl>'
    )


def project_content(project, nexly_timeline):
    p = project
    title, description, detail = p["title"], p["desc"], p["longDesc"]
    labels, note = p.get("galleryLabels", []), p.get("mediaNote", "")
    demo = p.get("demo", "")
    if p["id"] == "cosmos":
        description = "Uma galáxia em Canvas 2D para explorar projetos e experiências."
        detail = "A navegação usa estrelas interativas e um menu em HTML. O projeto também inclui leitura offline e um currículo para impressão."
        demo = "https://breno-j-oliveira.github.io/Portfolio-Galaxia/"
        labels, note = ["Página inicial do Portfólio Galáxia"], ""
    if p["id"] == "nexly" and not demo:
        demo = "https://nexly-web.vercel.app/"
    actions = [link(p["github"], "Código de " + title)]
    if demo:
        demo_label = "Abrir o Portfólio Galáxia original" if p["id"] == "cosmos" else "Testar " + title
        actions.append(link(demo, demo_label))
    if p.get("docs"):
        actions.append(link(p["docs"], "README de " + title))

    figures = []
    for index, src in enumerate(p.get("gallery", [])):
        caption = labels[index] if index < len(labels) else note or title
        figures.append(
            f'<figure><a href="{e(src)}" aria-label="{e("Abrir imagem em tamanho original: " + caption)}">'
            f'<img src="{e(src)}" alt="" loading="lazy" decoding="async"></a>'
            f'<figcaption>{e(caption)}</figcaption></figure>'
        )
    gallery = ''
    if figures:
        media_note = f'<p class="subdued">{e(note)}</p>' if note and labels else ''
        gallery_names = {
            "nexly": "Telas de agenda, estoque e vendas",
            "arqon": "Telas do catálogo de locação",
            "nexusauth": "Identidade visual do NexusAuth",
            "zenith": "Diagrama das plataformas do Zenith",
            "estudos-python": "Ilustração de busca binária",
            "cosmos": "Captura da galáxia interativa",
        }
        summary = gallery_names.get(p["id"], "Imagens de " + title)
        gallery = f'<details><summary>{e(summary)}</summary>{media_note}<div class="media-grid">{"".join(figures)}</div></details>'
    preview = ""
    if p["id"] == "nexly":
        preview = f'<img class="case-preview" src="{e(p["cover"])}" alt="Painel demonstrativo do Nexly" width="1440" height="900">'
    development = (
        f'<details><summary>Desenvolvimento de {e(title)}</summary>'
        f'{paragraphs(detail)}</details>'
    )
    if p["id"] == "nexly" and nexly_timeline:
        development = nexly_case(nexly_timeline)
    return (
        f'<article class="row project-entry" id="{e(p["id"])}"><p class="subdued">{e(p["status"])}</p>'
        f'<div class="case-intro"><div><h3>{e(title)}</h3><p>{e(description)}</p>{tags(p["tags"])}</div>{preview}</div>'
        f'{development}<div class="project-actions">{"".join(actions)}</div>{gallery}'
        '<a class="back-to-index" href="#indice-projetos">Voltar ao índice de projetos</a></article>'
    )


def pages(data):
    owner = data["owner"]
    email = data["contact"]["emailDirect"]
    socials = {item["name"]: item["url"] for item in data["social"]}
    professional = [link(socials[name], name) for name in ("GitHub", "LinkedIn")]
    email_link = link("mailto:" + email, email)
    profile = (
        f'<div class="intro about-intro"><img src="{e(owner["photo"])}" alt="{e(owner["name"])}" '
        f'width="96" height="96" class="profile-photo">'
        f'<div><h1>Sobre mim</h1><p>{e(owner["bio"])}</p><p>{e(owner["bioLong"])}</p></div></div>'
    )
    about = profile + timeline(data) + skills(data) + education(data) + languages(data)
    projects = intro("Projetos", "Aplicações em equipe, serviços de backend e estudos pessoais.")
    projects += (
        '<div class="project-search" id="project-search" role="search" hidden>'
        '<label for="project-query">Buscar projetos</label>'
        '<div class="project-search-controls"><input id="project-query" type="search" '
        'placeholder="Ex.: Next.js, PHP ou autenticação" maxlength="100" spellcheck="false">'
        '<button class="copy-email" id="project-search-reset" type="button" hidden>Limpar</button></div>'
        '<p class="subdued" id="project-search-status" role="status" aria-atomic="true"></p></div>'
        '<p class="project-empty" id="project-empty" hidden>Nenhum projeto encontrado. '
        'Tente outro nome ou tecnologia.</p>'
    )
    project_links = ''.join(link('#' + p["id"], p["title"]) for p in data["projects"])
    projects += f'<nav class="project-index" id="indice-projetos" tabindex="-1" aria-label="Índice de projetos">{project_links}</nav>'
    grouped = {}
    for p in data["projects"]:
        group = "Estudos" if p["id"] == "estudos-python" else p["categoryLabel"]
        grouped.setdefault(group, []).append(p)
    nexly_timeline = next((item for item in data["timeline"] if "Nexly" in item["company"]), None)
    for group, items in grouped.items():
        entries = ''.join(project_content(p, nexly_timeline) for p in items)
        projects += block(group, f'<div class="rows">{entries}</div>')
    projects += '<p>' + link(owner["github"] + "?tab=repositories", "Ver todos os repositórios no GitHub") + '</p>'

    resume = intro(owner["name"], owner["role"] + " · " + owner["location"])
    resume += '<p>' + ' · '.join([email_link, *professional]) + '</p>'
    resume += ('<div class="resume-print"><div class="actions"><button class="button" type="button" data-print hidden>'
               'Imprimir currículo</button></div><p class="subdued">Para gerar um PDF, abra a opção '
               'Imprimir do navegador e escolha “Salvar como PDF”.</p></div>')
    resume += block("Perfil", paragraphs(owner["bio"] + '\n\n' + owner["bioLong"])) + timeline(data)
    resume += block("Projetos selecionados", '<div class="rows">' + ''.join(
        f'<article class="row"><h3>{link("projects.html#" + p["id"], p["title"])}</h3>'
        f'<p>{e(p["desc"])}</p></article>' for p in data["projects"] if p.get("featured")
    ) + '</div>')
    resume += skills(data) + education(data) + languages(data)

    services = intro("Serviços", "Desenvolvimento de interfaces, APIs e integrações para a web.")
    services += '<div class="rows">' + ''.join(
        f'<article class="row"><h2>{e(s["title"])}</h2><p>{e(s["description"])}</p>{tags(s["includes"])}</article>'
        for s in data["services"]
    ) + '</div>'
    services += block("Dúvidas frequentes", ''.join(
        f'<details class="row"><summary>{e(faq["q"])}</summary><p>{e(faq["a"])}</p></details>'
        for faq in data["faq"]
    )) + '<p>' + link('contact.html', 'Conversar sobre um projeto', button=True) + '</p>'

    contact = intro("Contato", "Busco uma oportunidade como desenvolvedor Full Stack júnior ou estagiário.")
    contact += block("E-mail", f'<div class="contact-method"><p>{email_link}</p>'
                     f'<button type="button" class="copy-email" data-copy-email="{e(email)}" hidden>Copiar e-mail</button></div>'
                     '<p class="subdued" id="copy-status" role="status"></p>')
    channels = (("LinkedIn", "Perfil e trajetória profissional"), ("GitHub", "Repositórios e código-fonte"))
    contact += block("Redes profissionais", '<ul class="rows contact-channels">' + ''.join(
        f'<li class="row">{link(socials[name], name)}<p class="subdued">{e(description)}</p></li>'
        for name, description in channels
    ) + '</ul>')
    contact += '<p class="subdued">' + e(owner["location"]) + '</p>'

    hub = intro("Links", owner["name"] + " · " + owner["role"])
    destinations = [('projects.html', 'Projetos'), ('resume.html', 'Currículo'), ('contact.html', 'Contato')]
    destinations.extend((url, name) for name, url in socials.items())
    hub += '<ul class="rows">' + ''.join(f'<li class="row">{link(url, name)}</li>' for url, name in destinations) + '</ul>'
    missing = intro("Página não encontrada", "O endereço pode ter mudado. Continue pelo início ou pelo índice de projetos.")
    missing += '<p>' + link("index.html", "Voltar ao início", button=True) + ' · ' + link("projects.html", "Ver projetos") + '</p>'
    return {
        "about.html": ("Sobre", owner["bio"], about),
        "projects.html": ("Projetos", "Projetos acadêmicos e pessoais de Breno J. Oliveira, com código e documentação.", projects),
        "resume.html": ("Currículo", "Experiência, formação e tecnologias de Breno J. Oliveira.", resume),
        "services.html": ("Serviços", "Sites, interfaces, APIs e automações desenvolvidos por Breno J. Oliveira.", services),
        "contact.html": ("Contato", "E-mail e perfis profissionais de Breno J. Oliveira.", contact),
        "links.html": ("Links", "Projetos, currículo e perfis de Breno J. Oliveira.", hub),
        "404.html": ("Página não encontrada", "Volte ao início do portfólio de Breno J. Oliveira.", missing),
    }
