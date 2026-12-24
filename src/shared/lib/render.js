/* Monta as seções a partir de window.PORTFOLIO_DATA e PORTFOLIO_CERTIFICATES. */
(function () {
  "use strict";

  var D = window.PORTFOLIO_DATA || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var ARROW_UR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  window.PortfolioIcons = { ARROW: ARROW, ARROW_UR: ARROW_UR, esc: esc };

  /* ---------- redes no hero e contato ---------- */
  var socials = D.social || [];
  var heroSoc = $("#hero-socials");
  if (heroSoc) {
    heroSoc.innerHTML = socials.map(function (s) {
      return '<a class="pill" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + "</a>";
    }).join("");
  }
  var mmSoc = $("#mm-socials");
  if (mmSoc) mmSoc.innerHTML = heroSoc ? heroSoc.innerHTML : "";
  var socRows = $("#social-rows");
  if (socRows) {
    var marks = {
      GitHub: '<path fill="currentColor" d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.35.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.16c0 .3.21.67.8.55A11.5 11.5 0 0 0 12 .7Z"/>',
      LinkedIn: '<path fill="currentColor" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2Z"/><circle cx="6.4" cy="6.4" r="1.85" fill="var(--brand-bg)"/><path fill="var(--brand-bg)" d="M4.8 9.4H8V20H4.8zm5.2 0h3.1v1.45c.58-1.04 1.65-1.75 3.28-1.75 3.25 0 3.82 2.1 3.82 4.88V20H17v-5.37c0-1.25-.02-2.58-1.73-2.58-1.73 0-2.04 1.3-2.04 2.5V20H10Z"/>'
    };
    socRows.innerHTML = socials.map(function (s) {
      var path = new URL(s.url, document.baseURI).pathname.replace(/\/$/, "");
      var handle = s.name === "GitHub" ? "@" + path.slice(1) : path;
      return '<a class="social-row" data-network="' + esc(s.name) + '" href="' + esc(s.url) + '" target="_blank" rel="noopener">' +
        '<svg class="network-mark" aria-hidden="true" viewBox="0 0 24 24">' + (marks[s.name] || "") + '</svg>' +
        '<span>' + esc(s.name) + '<small>' + esc(handle) + '</small></span><span class="arrow-ring" aria-hidden="true">' + ARROW_UR + "</span></a>";
    }).join("");
  }
  if (D.owner && D.owner.github) {
    var more = $("#more-github");
    if (more) more.href = D.owner.github;
  }

  /* ---------- marquee de tecnologias ---------- */
  var mq = $("#marquee");
  if (mq && D.tools) {
    var half = Math.ceil(D.tools.length / 2);
    var a = D.tools.slice(0, half), b = D.tools.slice(half);
    function row(list, cls) {
      var one = list.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
      return '<div class="marquee-row ' + cls + '" aria-hidden="true">' + one + one + "</div>";
    }
    mq.innerHTML = '<p class="sr">Tecnologias: ' + esc(D.tools.join(", ")) + "</p>" + row(a, "") + row(b, "marquee-row--rev");
  }

  /* ---------- estatísticas ---------- */
  var stats = $("#stats");
  if (stats && D.stats) {
    stats.innerHTML = window.PORTFOLIO_METRICS(D, window.PORTFOLIO_GITHUB, document.documentElement.lang.startsWith("en")).map(function (s, i) {
      var animate = typeof s.value === "number" && s.value < 100;
      return '<div class="stat" data-reveal style="--d:' + i * 120 + '"><b data-count="' + (animate ? s.value : "") + '">' +
        (s.value == null ? "—" : esc(s.value)) + esc(s.suffix || "") + "</b><span>" + esc(s.label) + "</span></div>";
    }).join("");
  }

  // A consulta pública atualiza o total no acesso. A coleta diária serve de reserva.
  if (stats && window.PORTFOLIO_GITHUB && typeof fetch === "function") {
    var commitStat = stats.querySelectorAll(".stat b")[2];
    var end = new Date(), begin = new Date(end);
    begin.setUTCFullYear(begin.getUTCFullYear() - 1);
    var date = function (d) { return d.toISOString().slice(0, 10); };
    var user = window.PORTFOLIO_GITHUB.user;
    var query = "author:" + user + " is:public author-date:" + date(begin) + ".." + date(end);
    fetch("https://api.github.com/search/commits?per_page=1&q=" + encodeURIComponent(query), {
      signal: AbortSignal.timeout(8000), headers: {Accept: "application/vnd.github+json"}
    }).then(function (r) {
      if (!r.ok) throw new Error("GitHub " + r.status);
      return r.json();
    }).then(function (r) {
      if (!commitStat || r.incomplete_results || typeof r.total_count !== "number") return;
      commitStat.dataset.done = "1";
      commitStat.removeAttribute("data-count");
      commitStat.textContent = r.total_count;
    }).catch(function () { /* Mantém o último total publicado se o GitHub estiver indisponível. */ });
  }

  /* ---------- catálogo de tecnologias ---------- */
  var catalog = $("#ferramentas");
  if (catalog) {
    var search = catalog.querySelector("input[type=search]");
    var result = catalog.querySelector(".tech-result");
    var normalize = function (s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[ .-]/g, ""); };
    if (search && result) {
      search.hidden = false;
      search.addEventListener("input", function () {
        var q = normalize(search.value.trim());
        var count = 0;
        catalog.querySelectorAll(".bento-card").forEach(function (card) {
          var found = q === "ia" || q === "ai" ? card.dataset.key === "ai" :
            q.length > 1 && normalize(card.querySelector("h4").textContent).includes(q);
          card.querySelectorAll("[data-tech]").forEach(function (item) {
            var name = normalize(item.dataset.tech);
            var hit = q.length === 1 ? name === q : !!q && name.includes(q);
            if (q === "ia" || q === "ai") hit = false;
            item.classList.toggle("tech-hit", hit);
            if (hit) found = true;
          });
          card.hidden = !!q && !found;
          if (!card.hidden) count++;
        });
        result.textContent = q && !count ? (document.documentElement.lang.startsWith("en") ? "No matches" : "Nenhum resultado") : "";
      });
    }
  }

  /* ---------- linha do tempo (experiência + formação) ---------- */
  var MONTHS = { jan: 1, fev: 2, feb: 2, mar: 3, abr: 4, apr: 4, mai: 5, may: 5, jun: 6, jul: 7, ago: 8, aug: 8, set: 9, sep: 9, out: 10, oct: 10, nov: 11, dez: 12, dec: 12 };
  function startKey(period) {
    var m = String(period).match(/(?:([A-Za-zçÇ]{3})\/)?(\d{4})/);
    if (!m) return 0;
    return parseInt(m[2], 10) * 12 + (m[1] && MONTHS[m[1].toLowerCase()] ? MONTHS[m[1].toLowerCase()] : 6);
  }
  var tlEl = $("#timeline");
  if (tlEl && D.timeline) {
    var items = [];
    D.timeline.forEach(function (t) {
      var parts = String(t.company).split(" · ");
      items.push({ type: t.type || "work", period: t.period, current: !!t.current, place: parts[0], org: parts[1] || "", role: t.role, desc: t.desc, list: t.achievements || [], stack: t.stack || [] });
    });
    (D.education || []).forEach(function (e) {
      var parts = String(e.school).split(" · ");
      var yp = String(e.year).split(" · ");
      items.push({ type: "edu", combined: e.combined, period: yp[0], current: /curso|atual|em andamento|in progress|current/i.test(yp[1] || ""), place: parts[0], org: parts[1] || "", role: e.title, desc: e.description, list: e.achievements || [], stack: e.stack || [] });
    });
    items.forEach(function (i) { i.k = i.type === "goal" ? Infinity : startKey(i.period); });
    items.sort(function (a, b) { return b.k - a.k || (a.type === "work" ? -1 : 1); });
    tlEl.innerHTML = '<li class="tl-line" aria-hidden="true"><i></i></li>' + items.map(function (i, n) {
      var more = i.list.length || i.stack.length;
      return '<li class="tl-item tl-item--' + i.type + '" style="--n:' + n + '"><span class="tl-dot" aria-hidden="true"></span>' +
        '<article class="tl-card' + (i.current ? " is-current" : "") + '"><header><span class="tl-type">' + (i.type === "goal" ? "Objetivo" : i.combined ? "Experiência e formação" : i.type === "work" ? "Experiência" : "Formação") + "</span>" +
        "<time>" + esc(i.period) + "</time>" + (i.current && i.type !== "goal" ? '<span class="tl-now"><i class="dot-live"></i>Atual</span>' : "") + "</header>" +
        "<h3>" + esc(i.place) + "</h3><p class=\"tl-role\">" + esc(i.role) + (i.org ? " · " + esc(i.org) : "") + "</p><p class=\"tl-desc\">" + esc(i.desc) + "</p>" +
        (i.type === "goal" ? '<a class="tl-contact" href="#contato">Falar comigo' + ARROW + '</a>' : "") +
        (more ? '<div class="tl-more" aria-hidden="true"><div><ul>'  + i.list.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>" +
          (i.stack.length ? '<div class="tl-stack">' + i.stack.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div>" : "") + '</div></div><button type="button" class="tl-toggle" aria-expanded="false">Ver detalhes<i>' + ARROW + "</i></button>" : "") +
        "</article></li>";
    }).join("");
    tlEl.addEventListener("click", function (e) {
      var b = e.target.closest(".tl-toggle");
      if (!b) return;
      var card = b.closest(".tl-card"), open = !card.classList.contains("is-open");
      card.classList.toggle("is-open", open);
      b.setAttribute("aria-expanded", open);
      card.querySelector(".tl-more")?.setAttribute("aria-hidden", !open);
      b.firstChild.textContent = open ? "Ocultar detalhes" : "Ver detalhes";
    });
  }

  /* ---------- recomendações ---------- */
  var recsEl = $("#recs"), RECS = window.PORTFOLIO_RECS || [];
  if (recsEl && RECS.length) {
    function initials(n) { return String(n).split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase(); }
    var recEnglish = document.documentElement.lang.startsWith("en");
    recsEl.innerHTML =
      '<div class="rec-track">' + RECS.map(function (r, i) {
        return '<figure class="rec" style="--i:' + i + '"><svg class="rec-q" viewBox="0 0 48 36" aria-hidden="true"><path d="M0 36V20C0 8 7 1 19 0v7c-6 1-9 5-9 10h9v19H0zm27 0V20C27 8 34 1 46 0v7c-6 1-9 5-9 10h9v19H27z"/></svg>' +
          '<blockquote><p>' + esc(r.text) + "</p></blockquote>" +
          '<figcaption><span class="rec-av" aria-hidden="true">' + esc(initials(r.name)) + (r.photo ? '<img src="' + esc((recEnglish ? "../" : "") + r.photo) + '" alt="" loading="lazy">' : "") + "</span>" +
          '<span class="rec-who"><b>' + esc(r.name) + "</b><small>" + esc(r.role) + (r.org ? " · " + esc(r.org) : "") + "</small>" +
          '<small class="rec-rel">' + esc(r.relation || "") + "</small><small>" + (recEnglish ? "LinkedIn · translated excerpt" : "LinkedIn") + (r.date ? " · " + esc(r.date) : "") + "</small></span>" +
          (r.linkedin ? '<a class="rec-in" href="' + esc(r.linkedin) + '" target="_blank" rel="noopener" aria-label="LinkedIn · ' + esc(r.name) + '">in</a>' : "") + "</figcaption>" +
          (r.example ? '<span class="rec-ex">exemplo</span>' : "") + "</figure>";
      }).join("") + "</div>";
    recsEl.querySelectorAll(".rec-av img").forEach(function (img) {
      img.addEventListener("error", function () { img.remove(); }, { once: true });
    });
  }

  /* ---------- botão de e-mail ---------- */
  var mail = D.owner && D.owner.email;
  if (mail) {
    var ml = $("#mail");
    if (ml) { ml.href = "mailto:" + mail; ml.textContent = mail; }
  }
})();
