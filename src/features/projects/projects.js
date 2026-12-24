/* Projetos: destaques + busca completa (texto, tecnologias, tipo, ordem). */
(function () {
  "use strict";

  var D = window.PORTFOLIO_DATA || {};
  var P = D.projects || [];
  var root = document.getElementById("projects-app");
  if (!root) return;
  var I = window.PortfolioIcons || {};
  var esc = I.esc || String;
  var ARROW_UR = I.ARROW_UR || "";
  var BASE = window.PORTFOLIO_BASE || "", PROJ = window.PORTFOLIO_PROJ || "projetos";

  var KIND = {
    hosted: { label: "Hospedagem prevista", short: "Online" },
    playground: { label: "Rode no navegador", short: "Executar" },
    repo: { label: "Repositório", short: "Código" }
  };
  var PAGE = 6;
  var st = { q: "", techs: [], kind: "all", sort: "featured", shown: PAGE, allTech: false };

  /* ---------- utilitários de busca ---------- */
  function fold(s) {
    return Array.from(String(s || "")).map(function (c) { return c.normalize("NFD")[0]; }).join("").toLowerCase();
  }
  var certTitle = function (id) {
    var c = (window.PORTFOLIO_CERTIFICATES || []).filter(function (x) { return x.id === id; })[0];
    return c ? c.title + " " + c.school : "";
  };
  function noAI(p) { return (p.badges || []).includes("noai"); }
  P.forEach(function (p, i) {
    p._i = i;
    p._f = {
      title: fold(p.title), desc: fold(p.desc + " " + (p.longDesc || "")), tags: fold((p.tags || []).join(" ")),
      meta: fold([p.categoryLabel, noAI(p) ? "No AI" : "", p.status, p.year, KIND[p.kind].label, certTitle(p.fromCert)].join(" "))
    };
  });

  function score(p, terms) {
    var total = 0;
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i], s = 0;
      if (p._f.title.indexOf(t) > -1) s += p._f.title.indexOf(t) === 0 ? 12 : 8;
      if (p._f.tags.indexOf(t) > -1) s += 6;
      if (p._f.desc.indexOf(t) > -1) s += 3;
      if (p._f.meta.indexOf(t) > -1) s += 2;
      if (!s) return 0;
      total += s;
    }
    return total || 1;
  }


  function techIndex() {
    var map = {};
    P.forEach(function (p) {
      (p.tags || []).forEach(function (t) { var k = t.toLowerCase(); (map[k] = map[k] || { name: t, n: 0 }).n++; });
    });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) { return b.n - a.n || a.name.localeCompare(b.name); });
  }
  var TECH = techIndex();

  function query() {
    var terms = fold(st.q).split(/\s+/).filter(Boolean);
    var res = P.map(function (p) { return { p: p, s: terms.length ? score(p, terms) : 1 }; })
      .filter(function (r) {
        if (!r.s) return false;
        var p = r.p;
        if (st.kind === "featured" && !p.featured) return false;
        if (st.kind === "noai" && !noAI(p)) return false;
        if (KIND[st.kind] && p.kind !== st.kind) return false;
        for (var i = 0; i < st.techs.length; i++) {
          if ((p.tags || []).map(function (x) { return x.toLowerCase(); }).indexOf(st.techs[i].toLowerCase()) < 0) return false;
        }
        return true;
      });
    res.sort(function (a, b) {
      if (terms.length && st.sort === "featured" && a.s !== b.s) return b.s - a.s;
      if (st.sort === "recent") return String(b.p.start || b.p.year).localeCompare(String(a.p.start || a.p.year)) || a.p._i - b.p._i;
      if (st.sort === "az") return a.p.title.localeCompare(b.p.title);
      return (b.p.featured ? 1 : 0) - (a.p.featured ? 1 : 0) || a.p._i - b.p._i;
    });
    return { list: res.map(function (r) { return r.p; }), terms: terms };
  }

  /* ---------- peças de interface ---------- */
  function actions(p) {
    if (p.featured || p.previewDemo) {
      var en = document.documentElement.lang.startsWith("en");
      return '<div class="p-actions"><button class="act act--main" type="button" data-preview="gallery" aria-haspopup="dialog">' +
        (en ? "Explore project" : "Explorar projeto") + '</button><button class="act" type="button" data-preview="demo" aria-haspopup="dialog">Demo</button>' +
        (p.github ? '<a class="act" href="' + esc(p.github) + '" target="_blank" rel="noopener">GitHub</a>' : "") + '</div>';
    }
    var h = "";
    var more = '<a class="act' + (p.kind === "repo" ? " act--main" : "") + '" href="' + PROJ + '/' + esc(p.id) + '/">' + (p.kind === "playground" ? "Detalhes" : "Estudo de caso") + "</a>";
    if (p.kind === "playground") h += '<button type="button" class="act act--main" data-play="' + esc(p.id) + '">Abrir e executar <i>' + ARROW_UR + "</i></button>";
    if (p.kind === "hosted") {
      var url = p.live ? (p.demo || p.hostPath) : "";
      h += url ? '<a class="act act--main" href="' + esc(url) + '" target="_blank" rel="noopener">Abrir demo <i>' + ARROW_UR + "</i></a>"
               : '<span class="act act--soon">Demo em breve</span>';
    }
    h += more;
    if (p.github) h += '<a class="act" href="' + esc(p.github) + '" target="_blank" rel="noopener">Código</a>';
    if (p.fromCert) h += '<button type="button" class="act act--cert" data-cert="' + esc(p.fromCert) + '" title="Ver o certificado deste projeto">Do curso</button>';
    return '<div class="p-actions">' + h + "</div>";
  }
  function tags(p) {
    return '<ul class="p-tags">' + (p.tags || []).slice(0, 6).map(function (t) {
      var on = st.techs.some(function (x) { return x.toLowerCase() === t.toLowerCase(); });
      return '<li><button type="button" data-tech="' + esc(t) + '" aria-pressed="' + on + '">' + esc(t) + "</button></li>";
    }).join("") + "</ul>";
  }
  var BADGE = {
    noai: ["No AI", '<path d="m5 12 4 4L19 6"/>'],
    team: ["TCC em equipe", '<path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 2c-3 0-6 1.5-6 4v2h12v-2c0-2.5-3-4-6-4zm8 0c-.5 0-1 0-1.500.1 1.200.9 2 2.100 2 3.900v2h6v-2c0-2.500-3-4-6.500-4z"/>'],
    dev: ["Em desenvolvimento", '<path d="M8 6 2 12l6 6M16 6l6 6-6 6"/>'],
    live: ["Operando no mercado", '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>'],
    academic: ["Projeto acadêmico", '<path d="M2 9l10-5 10 5-10 5L2 9zM6 11v5c0 1.500 2.700 3 6 3s6-1.500 6-3v-5"/>'],
    personal: ["Projeto pessoal", '<path d="M12 21s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 11c0 5.500-7 10-7 10z"/>'],
    course: ["Projeto de curso", '<path d="M4 5h16v12H4zM8 21h8M12 17v4"/>']
  };
  function badges(p) {
    if (!p.badges || !p.badges.length) return "";
    return '<ul class="badges">' + p.badges.map(function (b) {
      var d = BADGE[b]; if (!d) return "";
      return '<li class="badge badge--' + b + '"><svg viewBox="0 0 24 24" fill="' + (b === "team" ? "currentColor" : "none") + '" stroke="' + (b === "team" ? "none" : "currentColor") + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d[1] + "</svg>" + d[0] + "</li>";
    }).join("") + "</ul>";
  }
  function badge(p) {
    return '<span class="kind kind--' + p.kind + '">' + (p.kind === "hosted" && p.live ? '<i class="dot-live"></i>' : "") + esc(p.publicUrl ? (document.documentElement.lang.startsWith("en") ? "Website" : "Aplicação web") : p.featured && p.kind === "hosted" ? "Web" : KIND[p.kind].label) + "</span>";
  }

  function dates(p) {
    if (!p.year) return "";
    var english = document.documentElement.lang.startsWith("en");
    function label(date) {
      return new Intl.DateTimeFormat(english ? "en" : "pt-BR", {month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(date+"-01T00:00:00Z"));
    }
    if (!p.start) return '<time datetime="'+p.year+'">'+p.year+'</time>';
    return '<time datetime="'+p.start+'">'+label(p.start)+'</time>' + (p.start === p.end ? "" : " – " + (p.end ? '<time datetime="'+p.end+'">'+label(p.end)+'</time>' : english ? "Present" : "Atual"));
  }
  function showcase(p, k) {
    return '<article class="show" data-project="' + esc(p.id) + '" style="--k:' + k + '">' +
      '<div class="show-img" style="view-transition-name:vt-' + esc(p.id) + '"><img src="' + BASE + esc(p.cover) + '" alt="Imagem do projeto ' + esc(p.title) + '" loading="lazy">' + badge(p) + (p.year ? '<span class="yr">' + dates(p) + "</span>" : "") + "</div>" +
      '<div class="show-body"><h3><a href="' + PROJ + '/' + esc(p.id) + '/">' + esc(p.title) + "</a></h3>" + badges(p) + "<p>" + esc(p.desc) + "</p>" + tags(p) + actions(p) + "</div></article>";
  }
  function card(p, k) {
    var thumb;
    if (p.kind === "playground") {
      var code = p.playground.files[p.playground.files.length > 1 ? 2 : 0].code.split("\n").slice(0, 6).join("\n");
      thumb = '<div class="c-code" aria-hidden="true"><div class="c-dots"><i></i><i></i><i></i><span>' + esc(p.playground.files[p.playground.files.length > 1 ? 2 : 0].name) + "</span></div><pre>" + esc(code) + "</pre></div>";
    } else {
      thumb = !p.cover ? '' : '<div class="c-img"><img src="' + BASE + esc(p.cover) + '" alt="" loading="lazy"></div>';
    }
    return '<article class="pcard" data-project="' + esc(p.id) + '" style="--k:' + k + '">' + thumb +
      '<div class="c-body"><div class="c-meta">' + badge(p) + (p.example ? '<span class="ex">exemplo</span>' : "") + "<span>" + dates(p) + "</span></div>" +
      '<h3><a href="' + PROJ + '/' + esc(p.id) + '/">' + esc(p.title) + "</a></h3>" + badges(p) + "<p>" + esc(p.desc) + "</p>" + tags(p) + actions(p) + "</div></article>";
  }

  /* ---------- render ---------- */
  var el = {};
  function skeleton() {
    var counts = { all: P.length, featured: 0, noai: 0, hosted: 0, playground: 0, repo: 0 };
    P.forEach(function (p) { if (p.featured) counts.featured++; if (noAI(p)) counts.noai++; counts[p.kind]++; });
    var kinds = [["all", "Todos"], ["featured", "Destaques"], ["noai", "No AI"], ["hosted", "Hospedagem prevista"], ["playground", "Rodar no navegador"], ["repo", "Repositório"]];
    root.innerHTML =
      '<div class="psearch" data-reveal>' +
      '<label class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
      '<span class="sr">Buscar projetos</span><input id="q" type="search" placeholder="Buscar projetos" autocomplete="off" spellcheck="false">' +
      '<kbd>/</kbd><button type="button" class="clear" id="qclear" aria-label="Limpar busca" hidden>×</button></label>' +
      '<div class="kinds" role="group" aria-label="Tipo de projeto">' + kinds.map(function (k) {
        return '<button type="button" data-kind="' + k[0] + '" aria-pressed="' + (k[0] === "all") + '">' + k[1] + "<small>" + counts[k[0]] + "</small></button>";
      }).join("") + "</div>" +
      '<div class="techbar"><span class="tl">Tecnologias</span><div class="techs" id="techs"></div></div>' +
      '<div class="pmeta"><p id="pcount" aria-live="polite"></p><div class="pctl"><button type="button" id="preset" hidden>Limpar filtros</button>' +
      '<label>Ordenar <select id="psort"><option value="featured">Destaque</option><option value="recent">Mais recentes</option><option value="az">A–Z</option></select></label></div></div></div>' +
      '<div id="pfeat"></div><div id="pgrid"></div><div class="pmore"><button type="button" class="btn" id="pmore" hidden data-magnetic>Mostrar mais</button></div>' +
      '<div class="pempty" id="pempty" hidden><b>Nenhum projeto encontrado</b><p>Tente outra palavra ou remova algum filtro.</p><button type="button" class="btn" id="pempty-reset">Limpar filtros</button></div>';
    ["q", "qclear", "techs", "pcount", "preset", "psort", "pfeat", "pgrid", "pmore", "pempty"].forEach(function (id) { el[id] = document.getElementById(id); });
    if (window.PortfolioObserve) window.PortfolioObserve([root.querySelector(".psearch")]);
    else root.querySelector(".psearch").classList.add("is-in");
  }

  function renderTechs() {
    var list = st.allTech ? TECH : TECH.slice(0, 12);
    var sel = st.techs.map(function (t) { return t.toLowerCase(); });
    // tecnologias selecionadas sempre visíveis
    TECH.forEach(function (t) { if (sel.indexOf(t.name.toLowerCase()) > -1 && list.indexOf(t) < 0) list = list.concat([t]); });
    el.techs.innerHTML = list.map(function (t) {
      return '<button type="button" data-tech="' + esc(t.name) + '" aria-pressed="' + (sel.indexOf(t.name.toLowerCase()) > -1) + '">' + esc(t.name) + "<small>" + t.n + "</small></button>";
    }).join("") + (TECH.length > 12 ? '<button type="button" class="more" id="techmore">' + (st.allTech ? "Menos" : "+" + (TECH.length - 12)) + "</button>" : "");
  }

  function render() {
    var r = query(), list = r.list, terms = r.terms;
    var filtered = !!(terms.length || st.techs.length || st.kind !== "all");
    el.qclear.hidden = !st.q;
    el.preset.hidden = !filtered;
    renderTechs();
    var activeKind = !filtered && !st.browse && st.sort === "featured" ? "featured" : st.kind;
    root.querySelectorAll("[data-kind]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.kind === activeKind); });

    var feat = [], rest = list;
    if (activeKind === "featured") {
      feat = list.filter(function (p) { return p.featured; });
      rest = [];
    }
    el.pfeat.innerHTML = feat.length
      ? '<div class="sec-label"><span>Em destaque</span><i></i><small>' + String(feat.length).padStart(2, "0") + '</small></div><div class="show-grid" id="show-grid">' +
        feat.map(showcase).join("") + "</div>"
      : "";

    var visible = rest.slice(0, st.shown);
    el.pgrid.innerHTML = (rest.length ? '<div class="sec-label"><span>' + (filtered ? "Resultados" : "Todos os projetos") + "</span><i></i><small>" + String(rest.length).padStart(2, "0") + '</small></div><div class="pgrid">' +
      visible.map(function (p, i) { return card(p, i % PAGE); }).join("") + "</div>" : "");
    el.pmore.hidden = rest.length <= st.shown;
    el.pmore.textContent = "Mostrar mais (" + (rest.length - st.shown) + ")";
    el.pempty.hidden = list.length > 0;
    el.pcount.innerHTML = list.length
      ? "<b>" + list.length + "</b> " + (list.length === 1 ? "projeto" : "projetos") + (filtered ? " encontrados" : " no total · busque para achar os demais")
      : "Nenhum resultado";
  }

  function set(patch) {
    for (var k in patch) st[k] = patch[k];
    st.shown = patch.shown || PAGE;
    render();
  }

  /* ---------- eventos ---------- */
  skeleton();
  var typing;
  el.q.addEventListener("input", function () { clearTimeout(typing); typing = setTimeout(function () { set({ q: el.q.value.trim() }); }, 120); });
  var tq; el.q.addEventListener("input", function () { clearTimeout(tq); tq = setTimeout(function () { if (el.q.value.trim().length > 2 && window.PortfolioTrack) window.PortfolioTrack("busca-" + el.q.value.trim().toLowerCase().slice(0, 30), "Busca de projetos"); }, 1500); });
  el.qclear.addEventListener("click", function () { el.q.value = ""; set({ q: "" }); el.q.focus(); });
  el.psort.addEventListener("change", function () { set({ sort: el.psort.value }); });
  function reset() { el.q.value = ""; el.psort.value = "featured"; set({ q: "", techs: [], kind: "all", browse: false, sort: "featured" }); }
  el.preset.addEventListener("click", reset);
  document.getElementById("pempty-reset").addEventListener("click", reset);
  el.pmore.addEventListener("click", function () { st.shown += PAGE; render(); });

  root.addEventListener("click", function (e) {
    var t = e.target.closest("[data-tech]");
    if (t) {
      var name = t.dataset.tech, i = st.techs.findIndex(function (x) { return x.toLowerCase() === name.toLowerCase(); });
      var next = st.techs.slice(); if (i > -1) next.splice(i, 1); else next.push(name);
      return set({ techs: next });
    }
    if (e.target.closest("#techmore")) { st.allTech = !st.allTech; return render(); }
    var k = e.target.closest("[data-kind]");
    if (k) return set({ kind: k.dataset.kind, browse: k.dataset.kind === "all" });
    var pl = e.target.closest("[data-play]");
    if (pl && window.PortfolioTrack) window.PortfolioTrack("playground-" + pl.dataset.play, "Playground aberto");
    if (pl && window.PortfolioPlayground) return window.PortfolioPlayground.open(pl.dataset.play, pl);
    var c = e.target.closest("[data-cert]");
    if (c && window.PortfolioCerts) return window.PortfolioCerts.reveal(c.dataset.cert);
  });

  document.addEventListener("keydown", function (e) {
    var tag = (document.activeElement || {}).tagName;
    if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && !document.querySelector("dialog[open]")) {
      e.preventDefault();
      el.q.focus({ preventScroll: false });
      el.q.scrollIntoView({ block: "center", behavior: "smooth" });
    } else if (e.key === "Escape" && document.activeElement === el.q && el.q.value) {
      el.qclear.click();
    }
  });

  var qs = new URLSearchParams(location.search).get("q");
  if (qs) { el.q.value = qs; st.q = qs; }
  // tecnologias da seção "Sobre" levam à busca de projetos
  var chipMap = [];
  Array.prototype.forEach.call(document.querySelectorAll("#bento .chip"), function (chip) {
    var term = chip.dataset.tech || chip.textContent.trim();
    var n = P.filter(function (p) { return (p.tags || []).includes(term); }).length;
    if (!n) { chip.classList.add("is-none"); return; }
    chip.classList.add("is-link");
    chip.title = n + (document.documentElement.lang.startsWith("en")
      ? (n === 1 ? " project uses " : " projects use ")
      : (n === 1 ? " projeto usa " : " projetos usam ")) + term;
    chip.innerHTML = '<button type="button" class="chip-b">' + chip.innerHTML + "<sup>" + n + "</sup></button>";
    chip.addEventListener("click", function () {
      el.q.value = ""; set({ q: "", techs: [term], kind: "all" });
      document.getElementById("projetos").scrollIntoView({ behavior: "smooth" });
      if (window.PortfolioTrack) window.PortfolioTrack("tecnologia-" + term, "Tecnologia clicada");
    });
  });

  render();

  window.PortfolioProjects = { search: function (q) { el.q.value = q; set({ q: q }); } };
})();
