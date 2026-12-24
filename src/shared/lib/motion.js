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
    }, RM || location.hash || !pre ? 0 : 540);
  }

  if (RM || !pre || location.hash) {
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
    if (RM) { el.textContent = words[0]; return; }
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
    mbtn.addEventListener("click", function () { setMenu(!doc.classList.contains("menu-open")); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && doc.classList.contains("menu-open")) { setMenu(false); mbtn.focus(); } });
    window.matchMedia("(min-width:901px)").addEventListener("change", function (e) { if (e.matches) setMenu(false); });
  }

  /* ---------- currículo ---------- */
  var SITE = window.PORTFOLIO_SITE || {}, CV = SITE.resume || {}, BASE = window.PORTFOLIO_BASE || "";
  var cvCard = $("#curriculo"), cvDown = $("#cv-download"), cvView = $("#cv-view"), cvStatus = $("#cv-status");
  if (CV.available && CV.file) {
    $$("[data-cv]").forEach(function (a) { a.href = BASE + CV.file; a.setAttribute("download", ""); });
    if (cvDown) { cvDown.href = BASE + CV.file; cvDown.setAttribute("download", ""); }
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
