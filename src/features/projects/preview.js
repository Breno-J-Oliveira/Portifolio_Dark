/* Prévia dos projetos. Simulações isoladas, sem chamadas às aplicações. */
(function () {
  "use strict";
  const dialog = document.getElementById("project-preview");
  const root = document.getElementById("projects-app");
  if (!dialog || !root) return;
  const en = document.documentElement.lang.startsWith("en");
  const t = (pt, english) => en ? english : pt;
  const esc = window.PortfolioIcons.esc;
  const base = window.PORTFOLIO_BASE || "";
  const projects = window.PORTFOLIO_DATA.projects;
  const button = (key, label) => '<button type="button" class="act" data-pv="' + key + '">' + esc(label) + '</button>';
  const external = (url, label) => '<a class="act" target="_blank" rel="noopener" href="' + esc(url) + '">' + esc(label) + ' ↗</a>';
  let project, photos, index, mode, state;

  function demo(p) {
    const yes = state === 1;
    switch (p.id) {
      case "nexusauth":
        return [t("Gerenciar usuários", "Manage users"), ["USER", "MANAGER", "ADMIN"], [
          t("Acesso negado · perfil de usuário", "Denied · standard user"),
          t("Acesso negado · ação exclusiva de administrador", "Denied · admins only"),
          t("Acesso autorizado · administrador", "Allowed · administrator")
        ][state], t("Escolha um perfil para testar uma permissão de exemplo.", "Choose a role to test a sample permission.")];
      case "nexly":
        return [t("14h30 · Tratamento capilar","2:30 PM · Hair treatment"),
          [t("Agendar","Schedule"),t("Concluir atendimento","Complete service"),t("Cancelar","Cancel")],
          [t("Agendado","Booked"),t("Concluído","Completed"),t("Cancelado","Cancelled")][state] + " · " + t("Estoque","Inventory") + " " + (yes ? 470 : 500) + " ml",
          t("O serviço consome 30 ml de produto. Só a conclusão movimenta o estoque.","The service uses 30 ml of product. Only completion updates inventory.")];
      case "zenith":
        return [t("Revisar a documentação da API","Review API documentation"),
          [t("Caixa de entrada","Inbox"),t("Planejar para hoje","Plan for today"),t("Concluir","Complete")],
          [t("Sem data","Unscheduled"),t("Hoje · 19h – 19h45","Today · 7:00 – 7:45 PM"),t("Concluída · 1 de 1","Done · 1 of 1")][state],
          t("Mova a tarefa entre a caixa de entrada, o planejamento diário e a revisão.","Move the task from your inbox to today’s plan and weekly review.")];
      case "isobara":
        return [t("Comparação de cidades","City comparison"),[t("Temperatura","Temperature"),t("Chance de chuva","Rain probability"),t("Vento","Wind")],
          ["Santo André 23 °C · Santos 27 °C","Santo André 30% · Santos 60%","Santo André 12 km/h · Santos 19 km/h"][state],
          t("Alterne a variável para comparar as cidades. Os valores não são uma previsão real.","Switch metrics to compare cities. These are sample values, not a live forecast.")];
      case "purple-talent":
        return [t("Minha candidatura · Analista de segurança","My application · Security analyst"),
          [t("Vaga","Opening"),t("Candidatura","Application"),t("Devolutiva","Feedback")],
          [t("Vaga aberta · Avaliação por estudo de caso.","Open position · Case study assessment."),t("Respostas recebidas · Em análise pela mentoria.","Answers received · Awaiting mentor review."),t("Mentoria · Boa organização das evidências. Explique também como chegou à conclusão.","Mentor · Well-organized evidence. Explain how you reached your conclusion too.")][state],
          t("Explore as etapas de uma candidatura, da leitura da vaga ao retorno da equipe.","Explore an application from the opening to the team’s feedback.")];
      case "arqon":
        return [t("Locação · Vestido de gala","Rental · Evening gown"),["1 "+t("dia","day"),"3 "+t("dias","days"),"5 "+t("dias","days")],
          t("Total estimado","Estimated total") + " · R$ " + (1 + state * 2) * 90,
          t("Selecione o período de locação com uma diária ilustrativa de R$ 90.","Choose the rental period at a sample rate of R$ 90 per day.")];
      case "keeper":
        return [t("Portaria · Conferência de veículo","Gate · Vehicle check"),
          [t("Ler placa","Read plate"),t("Validar QR","Validate QR"),t("Confirmar entrada","Confirm entry")],
          [t("Veículo identificado","Vehicle identified"),t("Credencial vinculada ao veículo","Credential matches vehicle"),t("Entrada registrada no painel","Entry logged in dashboard")][state],
          t("Explore as etapas de uma entrada autorizada sem coletar imagens reais.","Explore the steps of a valid entry without capturing real images.")];
    }
  }

  function draw() {
    const area = dialog.querySelector(".pv-scene");
    const d = mode === "demo" && demo(project);
    dialog.querySelectorAll(".pv-switch button").forEach(b => b.setAttribute("aria-pressed", b.dataset.pv === mode));
    if (d) {
      area.innerHTML = '<div class="pv-sim"><small>' + t("Simulação · Dados fictícios","Simulation · Sample data") +
        '</small><h3>' + esc(d[0]) + '</h3><p>' + esc(d[3]) + '</p><div class="pv-options">' +
        d[1].map((label, i) => button(i, label)).join("") + '</div><output></output></div>';
      updateDemo();
      return;
    }
    if (!photos.length) { area.textContent = project.desc; return; }
    area.innerHTML = '<a class="pv-image" target="_blank" rel="noopener"><img></a><div class="pv-caption">' +
      (photos.length > 1 ? button("prev","←") : "") + '<span aria-live="polite"></span>' +
      (photos.length > 1 ? button("next","→") : "") + '</div>';
    area.querySelectorAll("button").forEach(b => b.setAttribute("aria-label", b.dataset.pv === "prev" ? t("Imagem anterior","Previous image") : t("Próxima imagem","Next image")));
    slide(0);
  }

  function slide(step) {
    index = (index + step + photos.length) % photos.length;
    const img = dialog.querySelector(".pv-image img");
    const label = (project.galleryLabels || [])[index] || project.title;
    img.src = base + photos[index];
    img.alt = label;
    img.parentElement.href = img.src;
    img.parentElement.title = t("Ampliar imagem","Enlarge image");
    dialog.querySelector(".pv-caption span").textContent = (index+1) + " / " + photos.length + " · " + label;
  }

  function updateDemo() {
    dialog.querySelector("output").textContent = demo(project)[2];
    dialog.querySelectorAll(".pv-options button").forEach((b,i) => b.setAttribute("aria-pressed", i === state));
  }

  function open(p, initial) {
    project = p;
    photos = p.gallery?.length ? p.gallery : p.cover ? [p.cover] : [];
    index = state = 0;
    mode = initial;
    const c = p.case || {};
    const details = (window.PORTFOLIO_PROJ || "projetos") + "/" + p.id + "/";
    const contribution = ["keeper", "nexly"].includes(p.id) ? p.longDesc.split("\n\n")[1] : "";
    const facts = [c.role, c.team, p.status].filter(Boolean);
    const section = (title, text) => text ? '<h3>' + esc(title) + '</h3><p>' + esc(text) + '</p>' : "";
    dialog.dataset.project = p.id;
    dialog.innerHTML = '<header class="pv-head"><div><small>' + esc([p.categoryLabel,p.year].filter(Boolean).join(" · ")) +
      '</small><h2 id="preview-title">' + esc(p.title) + '</h2></div>' + button("close","×") + '</header>' +
      '<div class="pv-layout"><div class="pv-media"><div class="pv-switch">' +
      (photos.length ? button("gallery",t("Galeria","Gallery")) : "") + (demo(p) ? button("demo","Demo") : "") +
      '</div><div class="pv-scene"></div></div><div class="pv-info"><small>' + esc(facts.join(" · ")) + '</small>' +
      '<p class="pv-lead">' + esc(c.solution || p.desc) + '</p>' +
      section(t("Desafio","Challenge"),c.problem) +
      section(t("Minha contribuição","My contribution"),contribution) +
      section(t("Implementação","Implementation"),(c.decisions || []).join(" ")) +
      section(t("Resultado","Outcome"),c.result) +
      '<div class="pv-tags">' + p.tags.map(tag => '<span>' + esc(tag) + '</span>').join("") + '</div></div></div>' +
      '<footer class="pv-links"><a class="act act--main" href="' + esc(details) + '">' + t("Ver mais detalhes","View details") + '</a>' +
      (p.github ? external(p.github,"GitHub") : "") + (p.publicUrl ? external(p.publicUrl,t("Acessar plataforma","Visit website")) : "") +
      (p.playground ? button("run", t("Executar","Run")) : "") + '</footer>';
    dialog.querySelector('[data-pv="close"]').setAttribute("aria-label",t("Fechar","Close"));
    draw();
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  root.addEventListener("click", e => {
    const card = e.target.closest("article[data-project]");
    if (!card || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || window.getSelection()?.toString()) return;
    const control = e.target.closest("a,button");
    if (control && !control.matches("h3 a,[data-preview]")) return;
    const p = projects.find(item => item.id === card.dataset.project);
    if (!p) return;
    e.preventDefault();
    open(p,control?.dataset.preview || "gallery");
  });
  dialog.addEventListener("click", e => {
    const key = e.target.closest("[data-pv]")?.dataset.pv;
    if (key === "close" || e.target === dialog) dialog.close();
    else if (key === "run") { dialog.close(); window.PortfolioPlayground?.open(project.id); }
    else if (key === "next" || key === "prev") slide(key === "next" ? 1 : -1);
    else if (key === "demo" || key === "gallery") { mode = key; draw(); }
    else if (key && /^\d+$/.test(key)) { state = Number(key); updateDemo(); }
  });
  dialog.addEventListener("keydown",e => {
    if (mode === "gallery" && photos.length > 1 && ["ArrowLeft","ArrowRight"].includes(e.key)) {
      e.preventDefault(); slide(e.key === "ArrowRight" ? 1 : -1);
    }
  });
  const id = new URLSearchParams(location.search).get("demo");
  const requested = projects.find(p => p.id === id);
  if (requested && demo(requested)) open(requested,"demo");
})();
