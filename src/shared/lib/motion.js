/* Animações e interações gerais do site. JavaScript puro, sem dependências. */
(function () {
  "use strict";

  var doc = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINE = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  /* ---------- hero: separa o nome em letras ---------- */
  var idx = 0;
  $$("[data-split]").forEach(function (row) {
    var txt = row.textContent;
    row.textContent = "";
    Array.prototype.forEach.call(txt, function (ch) {
      var m = document.createElement("span");
      m.className = "mask";
      var c = document.createElement("span");
      c.className = "ch";
      c.style.setProperty("--i", idx++);
      c.textContent = ch === " " ? "\u00a0" : ch;
      m.appendChild(c);
      row.appendChild(m);
    });
  });

  /* ---------- preloader e início da orquestração ---------- */
  var pre = $("#preloader"), bar = $("#preloader-bar"), pct = $("#preloader-pct"), word = $("#pl-word");
  var started = false;
  var skipIntro = RM || !pre || location.hash || matchMedia("(max-width: 700px)").matches;
  if (!RM && "IntersectionObserver" in window) {
    var ruleObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("lit");
        observer.unobserve(entry.target);
      });
    });
    document.querySelectorAll(".section-rule,.case-sec").forEach(function (el) {
      ruleObserver.observe(el);
    });
  }

  function start() {
    if (started) return;
    started = true;
    if (pre) pre.classList.add("is-done");
    setTimeout(function () {
      doc.classList.add("is-ready");
      initReveals();
      startTyping();
      if (pre) pre.style.display = "none";
    }, skipIntro ? 0 : 540);
  }

  if (skipIntro) {
    start();
  } else {
    var t0 = performance.now(), MIN = 840, fontsOk = false;
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fontsOk = true; });
    else fontsOk = true;
    (function tick(now) {
      if (started) return;
      var p = clamp((now - t0) / MIN, 0, 1);
      var shown = fontsOk || p < .9 ? p : .9;
      bar.style.transform = "scaleX(" + shown + ")";
      var n = Math.round(shown * 100);
      pct.textContent = n;
      var w = n < 30 ? "Design" : n < 60 ? "Código" : n < 90 ? "Produto" : "Olá";
      if (word && word.textContent !== w) { word.textContent = w; word.classList.remove("swap"); void word.offsetWidth; word.classList.add("swap"); }
      if (shown >= 1) { setTimeout(start, 65); return; }
      requestAnimationFrame(tick);
    })(t0);
    setTimeout(start, 2200); // garantia: nunca trava o site
  }

  /* ---------- digitação ---------- */
  function startTyping() {
    var el = $("#typed");
    if (!el) return;
    var words;
    try { words = JSON.parse(el.dataset.words); } catch (e) { words = [el.textContent]; }
    if (RM || matchMedia("(max-width:700px)").matches) { el.textContent = words[0]; return; }
    var w = 0, i = 0, del = false;
    el.textContent = "";
    function step() {
      var word = words[w];
      if (!del) {
        i++;
        el.textContent = word.slice(0, i);
        if (i === word.length) { del = true; return setTimeout(step, 2000); }
        return setTimeout(step, 55 + Math.random() * 45);
      }
      i--;
      el.textContent = word.slice(0, i);
      if (i === 0) { del = false; w = (w + 1) % words.length; return setTimeout(step, 350); }
      setTimeout(step, 24);
    }
    setTimeout(step, 2300);
  }

  /* ---------- aparecer ao rolar ---------- */
  function initReveals() {
    var els = $$("[data-reveal]:not([data-reveal=clip]), .tier, .tl-item, .gh");
    var clips = $$("[data-reveal=clip]");
    els.concat(clips).forEach(function (el) {
      if (el.dataset.d) el.style.setProperty("--d", el.dataset.d);
    });
    if (!("IntersectionObserver" in window)) { els.concat(clips).forEach(function (e) { e.classList.add("is-in"); }); return; }
    // elementos recortados por clip-path precisam de limiar 0 para o observer enxergá-los
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        cio.unobserve(en.target);
      });
    }, { threshold: 0 });
    clips.forEach(function (el) { cio.observe(el); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        io.unobserve(en.target);
        $$("[data-count]", en.target).forEach(countUp);
        if (en.target.matches("[data-count]")) countUp(en.target);
        if (en.target.matches(".tier--legendary")) fillProgress(en.target);
      });
    }, { threshold: .12, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (el) { io.observe(el); });
    window.PortfolioObserve = function (nodes) { nodes.forEach(function (n) { io.observe(n); }); };
    document.dispatchEvent(new CustomEvent("portfolio:ready"));
  }

  function countUp(el) {
    var target = parseInt(el.dataset.count, 10);
    if (isNaN(target) || el.dataset.done) return;
    el.dataset.done = "1";
    if (RM) return;
    var t0 = performance.now(), dur = 1500;
    (function f(now) {
      var p = clamp((now - t0) / dur, 0, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }

  function fillProgress(scope) {
    var bar = $(".course-progress .bar i", scope);
    if (bar) bar.style.width = bar.dataset.to;
  }

  /* ---------- texto que acende conforme a rolagem ---------- */
  var lead = $("#about-lead");
  var words = [];
  if (lead) {
    var parts = lead.textContent.trim().split(/\s+/);
    lead.textContent = "";
    parts.forEach(function (p, i) {
      var s = document.createElement("span");
      s.className = "w";
      s.textContent = p;
      lead.appendChild(s);
      if (i < parts.length - 1) lead.appendChild(document.createTextNode(" "));
      words.push(s);
    });
  }
  function scrubWords() {
    if (!lead) return;
    var r = lead.getBoundingClientRect(), vh = window.innerHeight;
    var p = RM ? 1 : clamp((vh * .82 - r.top) / (r.height + vh * .25), 0, 1);
    var n = Math.round(p * words.length);
    words.forEach(function (w, i) { w.classList.toggle("on", i < n); });
  }

  /* ---------- cabeçalho, progresso e seção ativa ---------- */
  var header = $("#header"), prog = $("#progress"), lastY = 0, ticking = false;
  function onScroll() {
    var y = window.scrollY, h = doc.scrollHeight - window.innerHeight;
    prog.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";
    header.classList.toggle("is-scrolled", y > 24);
    header.classList.toggle("is-hidden", y > 480 && y > lastY + 4 && !document.querySelector("dialog[open]"));
    if (y < lastY - 4 || y < 480) header.classList.remove("is-hidden");
    lastY = y;
    scrubWords();
    var tl = $("#timeline");
    if (tl) {
      var tr = tl.getBoundingClientRect();
      tl.style.setProperty("--tp", clamp((window.innerHeight * .6 - tr.top) / tr.height, 0, 1).toFixed(3));
    }
    if (!RM) {
      var ph = $(".hero-photo");
      if (ph && y < window.innerHeight * 1.2) {
        doc.style.setProperty("--py", (y * -.08).toFixed(1) + "px");
        doc.style.setProperty("--rot", (y * .04).toFixed(1) + "deg");
      }
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener("resize", function () { scrubWords(); movePill(); });
  onScroll();

  var nav = $("#nav"), pill = $(".pill", nav), links = $$("a", nav).concat($$(".mm-nav a")), dots = $$("#dots a");
  function movePill() {
    var a = $("a.is-active", nav);
    if (!pill) return;
    if (!a) { nav.classList.remove("has-pill"); return; }
    nav.classList.add("has-pill");
    pill.style.width = a.offsetWidth + "px";
    pill.style.transform = "translateX(" + a.offsetLeft + "px)";
  }
  function setActive(id) {
    links.forEach(function (l) { l.classList.toggle("is-active", l.dataset.section === id); });
    dots.forEach(function (l) { l.classList.toggle("is-active", l.dataset.section === id); });
    movePill();
  }
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.dataset.spy); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("[data-spy]").forEach(function (s) { spy.observe(s); });
  }

  /* ---------- relógio de Santo André ---------- */
  var clock = $("#clock");
  function tickClock() {
    if (!clock) return;
    try {
      clock.textContent = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" }).format(new Date()) + " · BRT";
    } catch (e) { clock.textContent = ""; }
  }
  tickClock();
  setInterval(tickClock, 20000);

  /* ---------- luz que segue o mouse, cartões e botões magnéticos ---------- */
  var gx = 50, gy = 20, tx = 50, ty = 20;
  if (FINE && !RM) {
    window.addEventListener("pointermove", function (e) {
      tx = (e.clientX / window.innerWidth) * 100;
      ty = (e.clientY / window.innerHeight) * 100;
    }, { passive: true });
    var glowOn = false;
    function glow() {
      gx += (tx - gx) * .1; gy += (ty - gy) * .1;
      doc.style.setProperty("--gx", gx.toFixed(2) + "%");
      doc.style.setProperty("--gy", gy.toFixed(2) + "%");
      if (Math.abs(tx - gx) > .05 || Math.abs(ty - gy) > .05) requestAnimationFrame(glow); else glowOn = false;
    }
    window.addEventListener("pointermove", function () { if (!glowOn) { glowOn = true; requestAnimationFrame(glow); } }, { passive: true });
  }

  /* Ferramentas: efeitos locais, sem alterar o fluxo dos cartões. */
  var toolsSection = $("#ferramentas");
  if (toolsSection && !RM) {
    if ("IntersectionObserver" in window) {
      var toolsObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          var el = entry.target;
          if (el === toolsSection) {
            el.classList.toggle("tech-active", entry.isIntersecting);
          } else if (entry.isIntersecting) {
            el.classList.add("tech-enter");
            observer.unobserve(el);
          }
        });
      }, { rootMargin: "40px 0px" });
      toolsObserver.observe(toolsSection);
      toolsSection.querySelectorAll(".bento-card").forEach(function (card) { toolsObserver.observe(card); });
    }
    function moveToolLight(e) {
      var card = e.target.closest(".bento-card");
      if (!card) return;
      var rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
      card.style.setProperty("--my", (e.clientY - rect.top) + "px");
    }
    toolsSection.addEventListener("pointerdown", moveToolLight, { passive: true });
    if (FINE) toolsSection.addEventListener("pointermove", moveToolLight, { passive: true });
  }

  if (FINE && !RM) {
    $$("[data-magnetic]").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * .28, y = (e.clientY - r.top - r.height / 2) * .38;
        b.style.transform = "translate(" + x + "px," + y + "px)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  }

  /* ---------- cursor personalizado ---------- */
  var cur = $("#cursor");
  if (cur && FINE) {
    var cx = 0, cy = 0, px = 0, py = 0, label = $("span", cur);
    window.addEventListener("pointermove", function (e) {
      px = e.clientX; py = e.clientY;
      cur.classList.add("is-on");
    }, { passive: true });
    document.addEventListener("pointerleave", function () { cur.classList.remove("is-on"); });
    var curOn = false;
    function loop() {
      cx += (px - cx) * .25; cy += (py - cy) * .25;
      cur.style.transform = "translate(" + cx + "px," + cy + "px)";
      if (Math.abs(px - cx) > .3 || Math.abs(py - cy) > .3) requestAnimationFrame(loop); else curOn = false;
    }
    window.addEventListener("pointermove", function () { if (!curOn) { curOn = true; requestAnimationFrame(loop); } }, { passive: true });
    document.addEventListener("pointerover", function (e) {
      var t = e.target.closest && e.target.closest("[data-cursor],a,button,.card");
      var txt = t && (t.dataset.cursor || "");
      cur.classList.toggle("is-big", !!(t && txt));
      cur.classList.toggle("has-label", !!txt);
      cur.classList.toggle("is-link", !!(t && !txt));
      label.textContent = txt || "";
    });
  }

  /* ---------- copiar e-mail ---------- */
  var toastEl = $("#toast"), toastT;
  window.PortfolioToast = function (msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2200);
  };
  var copyBtn = $("#copy-mail");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var mail = $("#mail").textContent.trim();
      var done = function () { window.PortfolioToast("E-mail copiado"); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(mail).then(done, function () { window.PortfolioToast(mail); });
      } else {
        var ta = document.createElement("textarea");
        ta.value = mail; document.body.appendChild(ta); ta.select();
        try { if (document.execCommand("copy")) done(); else window.PortfolioToast(mail); } catch (e) { window.PortfolioToast(mail); }
        ta.remove();
      }
    });
  }
  /* ---------- menu mobile ---------- */
  var menu = $("#mobile-menu"), mbtn = $("#menu-btn");
  $$(".mm-nav a").forEach(function (a, i) { a.style.setProperty("--n", i); });
  function setMenu(open) {
    doc.classList.toggle("menu-open", open);
    doc.classList.toggle("is-locked", open);
    mbtn.setAttribute("aria-expanded", open);
    mbtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menu.setAttribute("aria-hidden", !open);
    if (open) menu.removeAttribute("inert"); else menu.setAttribute("inert", "");
  }
  if (mbtn && menu) {
    if (header) header.addEventListener("click", function (event) {
      if (event.target.closest("a") && doc.classList.contains("menu-open")) setMenu(false);
    });
    mbtn.addEventListener("click", function () { setMenu(!doc.classList.contains("menu-open")); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && doc.classList.contains("menu-open")) { setMenu(false); mbtn.focus(); } });
    window.matchMedia("(min-width:901px)").addEventListener("change", function (e) { if (e.matches) setMenu(false); });
  }

  /* ---------- currículo ---------- */
  var SITE = window.PORTFOLIO_SITE || {}, CV = SITE.resume || {}, BASE = window.PORTFOLIO_BASE || "";
  var cvCard = $("#curriculo"), cvDown = $("#cv-download"), cvView = $("#cv-view"), cvStatus = $("#cv-status");
  if (CV.available && CV.file) {
    var isEn = document.documentElement.lang.toLowerCase().startsWith("en");
    var labels = isEn ? {
      title: "Download résumé", hint: "Choose a file format.", pdf: "PDF", word: "Word", close: "Close"
    } : {
      title: "Baixar currículo", hint: "Escolha o formato do arquivo.", pdf: "PDF", word: "Word", close: "Fechar"
    };
    var picker = document.createElement("dialog");
    picker.className = "cv-picker";
    picker.setAttribute("aria-labelledby", "cv-picker-title");
    var fileIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l5 5v13H6zM14 3v6h5M9 13h7M9 17h5"/></svg>';
    var downloadIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></svg>';
    picker.innerHTML = '<div class="cv-picker-head"><div class="cv-picker-heading"><span class="cv-picker-icon">' + fileIcon + '</span><h2 id="cv-picker-title"></h2></div><button type="button" class="cv-picker-close" autofocus>\u00d7</button></div><p class="cv-picker-hint"></p><div class="cv-picker-options"></div>';
    picker.querySelector("h2").textContent = labels.title;
    picker.querySelector(".cv-picker-hint").textContent = labels.hint;
    var close = picker.querySelector("button");
    close.setAttribute("aria-label", labels.close);
    close.addEventListener("click", function () { picker.close(); });
    var options = picker.querySelector(".cv-picker-options");
    [[CV.file, labels.pdf, "PDF"], [CV.docx, labels.word, "DOCX"]].forEach(function (item) {
      if (!item[0]) return;
      var link = document.createElement("a");
      link.href = BASE + item[0];
      link.download = item[0].split("/").pop();
      link.className = "cv-picker-option";
      var icon = document.createElement("span");
      icon.className = "cv-picker-file"; icon.innerHTML = fileIcon;
      var label = document.createElement("span"); label.className = "cv-picker-label"; label.textContent = item[1];
      var arrow = document.createElement("span");
      arrow.className = "cv-picker-arrow"; arrow.innerHTML = downloadIcon;
      link.append(icon, label, arrow);
      link.addEventListener("click", function () { picker.close(); });
      options.appendChild(link);
    });
    document.body.appendChild(picker);
    var trigger = null;
    picker.addEventListener("close", function () { if (trigger) trigger.focus(); });
    picker.addEventListener("click", function (e) { if (e.target === picker) {
      var r = picker.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) picker.close();
    } });
    $$(".cv-actions #cv-download, [data-cv]").forEach(function (a) {
      a.href = BASE + CV.file;
      a.removeAttribute("download");
      a.addEventListener("click", function (e) {
        if (!picker.showModal) return;
        e.preventDefault(); trigger = a; picker.showModal();
      });
    });
    if (cvView) { cvView.href = BASE + CV.file; cvView.hidden = false; }
    if (cvStatus) { cvStatus.textContent = CV.updated ? "Atualizado em " + CV.updated : "Atualizado"; cvStatus.classList.add("is-ok"); }
  } else if (cvCard) {
    cvCard.classList.add("is-soon");
    var soon = function (e) {
      e.preventDefault();
      cvCard.classList.remove("is-shake"); void cvCard.offsetWidth; cvCard.classList.add("is-shake");
      window.PortfolioToast("Currículo em atualização. Em breve aqui.");
    };
    if (cvDown) cvDown.addEventListener("click", soon);
    $$("[data-cv]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        if (setMenu) setMenu(false);
        cvCard.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(function () { cvCard.classList.remove("is-shake"); void cvCard.offsetWidth; cvCard.classList.add("is-shake"); window.PortfolioToast("Currículo em atualização. Em breve aqui."); }, RM ? 0 : 900);
      });
    });
  }

  /* ---------- barra inferior no celular ---------- */
  var mbar = $("#mbar"), contactSec = $("#contato");
  function updateBar() {
    if (!mbar) return;
    var y = window.scrollY, vh = window.innerHeight;
    var atContact = contactSec && contactSec.getBoundingClientRect().top < vh * .55;
    mbar.classList.toggle("is-on", y > vh * .7 && !atContact);
  }
  window.addEventListener("scroll", updateBar, { passive: true });
  updateBar();
})();

/* Navegação compacta para telas de toque. */
(function () {
  "use strict";
  var phone = matchMedia("(max-width: 700px)");
  var english = document.documentElement.lang.startsWith("en");
  var featured = document.getElementById("pfeat");
  function button(label, text) {
    var el = document.createElement("button");
    el.type = "button";
    el.setAttribute("aria-label", label);
    el.textContent = text;
    return el;
  }
  function projects() {
    if (!featured) return;
    var controls = featured.querySelector(".slide-nav");
    if (controls) controls.remove();
    var rail = featured.querySelector(".show-grid");
    if (!rail) return;
    rail.onscroll = null;
    if (!phone.matches || rail.children.length < 2) return;
    var label = featured.querySelector(".sec-label");
    if (!label) return;
    controls = document.createElement("div");
    controls.className = "slide-nav";
    var back = button(english ? "Previous project" : "Projeto anterior", "←");
    var next = button(english ? "Next project" : "Próximo projeto", "→");
    var count = document.createElement("span");
    count.setAttribute("aria-live", "polite");
    controls.append(back, count, next);
    label.append(controls);
    var index = 0;
    function update() {
      var step = rail.children[1].offsetLeft - rail.firstElementChild.offsetLeft;
      index = Math.max(0, Math.min(rail.children.length - 1, Math.round(rail.scrollLeft / step) || 0));
      count.textContent = (index + 1) + " / " + rail.children.length;
      back.disabled = index === 0;
      next.disabled = index === rail.children.length - 1;
    }
    function move(delta) {
      var target = rail.children[index + delta];
      if (target) rail.scrollTo({left: target.offsetLeft - rail.firstElementChild.offsetLeft});
    }
    back.onclick = function () { move(-1); };
    next.onclick = function () { move(1); };
    rail.onscroll = update;
    update();
  }
  var search = document.querySelector("#ferramentas input[type=search]");
  function syncSearch() {
    if (!phone.matches || !search) return;
    document.querySelectorAll("#bento .skill-toggle").forEach(function (toggle) {
      var card = toggle.closest(".bento-card");
      var open = !!search.value.trim() && !card.hidden || toggle.dataset.manual === "true";
      card.classList.toggle("folded", !open);
      toggle.setAttribute("aria-expanded", String(open));
    });
  }
  if (search) search.addEventListener("input", syncSearch);

  var graph = document.querySelector("#gh-app .gh-grid");
  function activity() {
    if (!graph) return;
    var trigger = document.querySelector(".activity-toggle");
    if (!phone.matches) {
      if (trigger) trigger.remove();
      graph.classList.remove("folded");
      return;
    }
    if (trigger) return;
    trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "activity-toggle";
    graph.before(trigger);
    function expand(open) {
      graph.classList.toggle("folded", !open);
      trigger.setAttribute("aria-expanded", String(open));
      trigger.textContent = open ? (english ? "Hide GitHub details" : "Ocultar detalhes do GitHub") :
        (english ? "View GitHub charts and activity" : "Ver gráficos e atividade do GitHub");
    }
    trigger.onclick = function () { expand(graph.classList.contains("folded")); };
    expand(false);
  }
  // Os nomes completos continuam disponíveis na busca e no painel aberto.
  var categories = {
    languages: ["Linguagens", "Languages", "M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"],
    frameworks: ["Frameworks", "Frameworks", "M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"],
    database: ["Banco de dados", "Databases", "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0"],
    security: ["Segurança", "Security", "M12 2L3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6"],
    frontend: ["Frontend & UI", "Frontend & UI", "M3 4h18v16H3zM3 9h18M9 9v11"],
    devops: ["DevOps & CI/CD", "DevOps & CI/CD", "M6 8v8m0-8a3 3 0 1 1 0-6 3 3 0 1 1 0 6M6 22a3 3 0 1 1 0-6 3 3 0 1 1 0 6M18 8a3 3 0 1 1 0-6 3 3 0 1 1 0 6v1q0 5-6 5t-6 3"],
    libraries: ["Bibliotecas e testes", "Libraries & tests", "M3 4v16M8 4v16M13 4v16M17 5l4 14"],
    architecture: ["Arquitetura", "Architecture", "M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4M5 16v-4h14v4"],
    ai: ["IA", "AI", "M10 3q1 9 9 10-8 1-9 9-1-8-9-9 8-1 9-10zM19 2v6m-3-3h6"],
    devices: ["Embedded & IoT", "Embedded & IoT", "M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M9 19v3m6-3v3"]
  };
  function compact() {
    document.querySelectorAll("#bento .bento-card").forEach(function (card) {
      var heading = card.querySelector("h4");
      if (!heading || !card.querySelector(".chips")) return;
      var toggle = heading.querySelector(".skill-toggle");
      if (!phone.matches) {
        if (toggle) heading.replaceChildren(toggle.dataset.title, toggle.querySelector("small"));
        card.classList.remove("folded");
        if (card.hasAttribute("data-restore-light")) {
          card.classList.add("is-light");
          card.removeAttribute("data-restore-light");
        }
        return;
      }
      if (toggle) return;
      if (card.classList.contains("is-light")) {
        card.setAttribute("data-restore-light", "");
        card.classList.remove("is-light");
      }
      toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "skill-toggle";
      var category = categories[card.dataset.key];
      var title = heading.firstChild.textContent;
      var count = heading.querySelector("small");
      if (!category || !count) return;
      toggle.dataset.title = title;
      toggle.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="' + category[2] + '"/></svg>';
      var name = document.createElement("span");
      name.textContent = title;
      name.dataset.short = category[english ? 1 : 0];
      toggle.append(name, count);
      heading.replaceChildren(toggle);
      card.classList.add("folded");
      toggle.setAttribute("aria-expanded", "false");
      toggle.onclick = function () {
        toggle.dataset.manual = String(!card.classList.toggle("folded"));
        toggle.setAttribute("aria-expanded", toggle.dataset.manual);
      };
    });
    syncSearch();
    activity();
    projects();
  }
  if (featured) new MutationObserver(projects).observe(featured, {childList:true});
  phone.addEventListener("change", compact);
  compact();
})();

/* Carrossel de recomendações e filtros compactos no celular. */
(function () {
  "use strict";
  var phone = matchMedia("(max-width:700px)");
  var track = document.querySelector("#recs .rec-track");
  var en = document.documentElement.lang.startsWith("en");
  if (track && track.children.length > 1) {
    var nav = document.createElement("div");
    nav.className = "rec-nav";
    var prev = document.createElement("button"), next = document.createElement("button"), count = document.createElement("span");
    prev.type = next.type = "button";
    prev.textContent = "←"; next.textContent = "→";
    prev.setAttribute("aria-label", en ? "Previous recommendation" : "Recomendação anterior");
    next.setAttribute("aria-label", en ? "Next recommendation" : "Próxima recomendação");
    count.setAttribute("aria-live", "polite");
    nav.append(prev, count, next);
    track.after(nav);
    var index = 0;
    function update() {
      if (!phone.matches) return;
      var step = track.children[1].offsetLeft - track.children[0].offsetLeft;
      index = Math.max(0, Math.min(track.children.length - 1, Math.round(track.scrollLeft / step) || 0));
      count.textContent = (index + 1) + " / " + track.children.length;
      prev.disabled = index === 0;
      next.disabled = index === track.children.length - 1;
    }
    function move(n) {
      var target = track.children[index + n];
      if (target) track.scrollTo({left: target.offsetLeft - track.children[0].offsetLeft});
    }
    prev.onclick = function () { move(-1); };
    next.onclick = function () { move(1); };
    track.addEventListener("scroll", update, {passive:true});
    phone.addEventListener("change", update);
    update();
  }
  var filters = document.querySelector("#projetos .techbar");
  if (filters) {
    var toggle = document.createElement("button");
    toggle.type = "button"; toggle.className = "tech-filter-toggle";
    filters.before(toggle);
    function set(open) {
      filters.classList.toggle("expanded", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? (en ? "Hide technologies" : "Ocultar tecnologias") : (en ? "Filter by technology" : "Filtrar por tecnologia");
    }
    toggle.onclick = function () { set(!filters.classList.contains("expanded")); };
    set(false);
  }
})();
