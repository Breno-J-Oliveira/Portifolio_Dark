/* Sistema de cartas de certificados: renderização, efeitos, modal e carrossel. */
(function () {
  "use strict";

  var DATA = window.PORTFOLIO_CERTIFICATES || [];
  var RAR = window.PORTFOLIO_RARITIES || {};
  var root = document.getElementById("certs");
  var modal = document.getElementById("cert-modal");
  if (!root || !modal) return;

  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var doc = document.documentElement;
  var icons = window.PortfolioIcons || { esc: function (v) { return String(v); }, ARROW: "", ARROW_UR: "" };
  var esc = icons.esc;
  var order = ["legendary", "epic", "uncommon"];
  var SPARK_RGB = { legendary: "255,214,120", epic: "196,168,255" };
  var X_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  var PREV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';

  /* ---------- emblema em SVG ---------- */
  function emblem(c, uid) {
    var id = "ring-" + uid, ring = c.emblemRing || (c.title + " · ");
    while (ring.length < 54) ring += " " + (c.emblemRing || c.title) + " ";
    var size = c.emblem.length > 4 ? 30 : c.emblem.length > 2 ? 40 : 52;
    return '<svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="' + id + '" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"/></defs>' +
      '<circle class="ring ring--soft" cx="100" cy="100" r="64"/>' +
      '<circle class="ring" cx="100" cy="100" r="96" stroke-opacity=".45"/>' +
      '<g class="spin"><text class="path-txt"><textPath href="#' + id + '" textLength="508" lengthAdjust="spacing">' + esc(ring) + "</textPath></text></g>" +
      '<g class="spin spin--rev"><circle class="ring" cx="100" cy="100" r="66" stroke-dasharray="2 7"/></g>' +
      '<circle class="ring" cx="100" cy="100" r="52"/>' +
      '<text class="mono-txt" x="100" y="102" text-anchor="middle" dominant-baseline="central" font-size="' + size + '">' + esc(c.emblem) + "</text></svg>";
  }

  /* ---------- carta ---------- */
  function cardHTML(c, i) {
    var hero = !!c.highlight;
    var label = (RAR[c.rarity] || {}).label || c.rarity;
    var fx = "";
    if (c.rarity === "legendary") fx = '<div class="card-fx" aria-hidden="true"><i class="halo"></i><i class="rays"></i><i class="rays rays--b"></i><canvas data-spark="legendary" data-n="46"></canvas></div>';
    else if (hero) fx = '<div class="card-fx" aria-hidden="true"><i class="halo"></i><canvas data-spark="epic" data-n="26"></canvas></div>';
    var done = c.status === "done";
    return '<div class="card-slot' + (hero ? " is-hero" : "") + '" data-rarity="' + c.rarity + '" style="--i:' + i + '">' + fx +
      (hero ? '<span class="ribbon">Destaque</span>' : "") +
      '<button type="button" class="card" data-id="' + esc(c.id) + '" aria-haspopup="dialog" data-cursor="Abrir" aria-label="Abrir certificado ' + esc(c.title) + ", raridade " + esc(label) + '">' +
      '<span class="card-frame"><span class="card-face">' +
      '<span class="card-top"><span class="rar">' + esc(label) + '</span><span class="yr">' + (c.example ? "exemplo" : esc(c.year)) + "</span></span>" +
      '<span class="card-art"><span class="emblem">' + emblem(c, c.id) + "</span></span>" +
      '<span class="card-info"><strong class="card-title">' + esc(c.title) + '</strong><span class="card-school">' + esc(c.school) + "</span></span>" +
      '<span class="card-foot"><span class="st ' + (done ? "is-done" : "is-live") + '">' + esc(c.statusLabel) + "</span><span>" + (c.learned.length ? c.learned.length + (c.learned.length === 1 ? (doc.lang.startsWith("en") ? " skill" : " aprendizado") : " aprendizados") : "") + "</span></span>" +
      '<span class="card-foil"></span></span></span></button></div>';
  }

  const tr = (pt,en) => doc.lang.startsWith("en") ? en : pt;
  function facts(c) {
    const entries = [
      [tr("Período","Period"), c.period],
      [tr("Situação","Status"), c.statusLabel],
      [tr("Local","Location"), c.place]
    ];
    return entries.filter(([,v])=>v && v!=="—").map(([label,v])=>
      '<div><dt>'+label+'</dt><dd>'+esc(v)+'</dd></div>').join("");
  }
  function render() {
    var out = "";
    order.forEach(function (r) {
      var list = DATA.filter(function (c) { return c.rarity === r; });
      if (!list.length) return;
      var meta = RAR[r] || { label: r, note: "" };
      var inner = "";
      // a carta em destaque fica no centro da fileira
      if (r !== "legendary" && list.length === 3) {
        var h = list.findIndex(function (c) { return c.highlight; });
        if (h > -1 && h !== 1) { var tmp = list[1]; list[1] = list[h]; list[h] = tmp; }
      }
      list.forEach(function (c, i) {
        const face = cardHTML(c, i);
        if (r !== "legendary") { inner += face; return; }
        const tags = c.id === "senai" ? ["TypeScript","NestJS","PostgreSQL","Scrum"] : c.learned;
        const title = c.id === "senai" ? tr("Desenvolvimento de Sistemas","Systems Development") : c.title;
        inner += '<div class="legend-slide">' + face + '<div class="legend-copy" data-rarity="legendary">' +
          '<small>'+esc(c.kind)+'</small><h4>'+esc(title)+'</h4><strong>'+esc(c.school)+'</strong>'+
          '<p>'+esc(c.summary)+'</p><dl class="cert-facts">'+facts(c)+'</dl>'+
          (tags.length ? '<ul class="cert-tags">'+tags.slice(0,4).map(v=>'<li>'+esc(v)+'</li>').join("")+'</ul>' : '')+
          '<button type="button" class="open-hint" data-open="'+esc(c.id)+'">'+tr("Explorar certificado","Explore certificate")+'<i>'+icons.ARROW_UR+'</i></button></div></div>';
      });
      out += '<section class="tier tier--' + r + '" data-rarity="' + r + '"><header class="tier-head"><h3><i></i>' + esc(meta.label) +
        '</h3><span>' + esc(meta.note) + " · " + String(list.length).padStart(2, "0") + '</span></header><div class="tier-grid">' + inner + "</div></section>";
    });
    root.innerHTML = out;
  }
  render();

  root.querySelectorAll(".tier").forEach(function (tier) {
    const row = tier.querySelector(".tier-grid");
    if (!row) return;
    const controls = document.createElement("div");
    controls.className = "tier-controls";
    controls.innerHTML = '<button type="button" aria-label="'+tr("Anterior","Previous")+'">←</button><span></span><button type="button" aria-label="'+tr("Próxima","Next")+'">→</button>';
    tier.querySelector(".tier-head").appendChild(controls);
    const step = () => row.children[0].getBoundingClientRect().width + 16;
    const count = controls.querySelector("span");
    let last = -1;
    function refresh(){
      controls.hidden = row.scrollWidth <= row.clientWidth + 1;
      const start = Math.round(row.scrollLeft/step());
      const shown = Math.max(1,Math.floor((row.clientWidth+1)/step()));
      const end = Math.min(row.children.length,start+shown);
      count.textContent = (start+1) + (end>start+1 ? "–"+end : "") + " / " + row.children.length;
      if(last!==start && tier.classList.contains("tier--legendary")){
        row.children[last]?.classList.remove("is-active");
        row.children[start]?.classList.add("is-active");
        last=start;
      }
    }
    function advance(n){
      const max = row.scrollWidth-row.clientWidth;
      const left = n>0 && row.scrollLeft>=max-2 ? 0 : n<0 && row.scrollLeft<2 ? max : row.scrollLeft+n*step();
      row.scrollTo({left,behavior:RM?"instant":"smooth"});
      if (RM) refresh();
    }
    row.addEventListener("keydown",e=>{
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const idx = Array.from(row.children).findIndex(item=>item.contains(e.target));
      if(idx<0)return;
      const next=(idx+(e.key==="ArrowLeft"?-1:1)+row.children.length)%row.children.length;
      row.children[next].querySelector(".card")?.focus({preventScroll:true});
      row.children[next].scrollIntoView({block:"nearest",inline:"start",behavior:RM?"instant":"smooth"});
    });
    controls.firstChild.onclick = () => advance(-1);
    controls.lastChild.onclick = () => advance(1);
    row.addEventListener("scroll",refresh,{passive:true});
    window.addEventListener("resize",refresh);
    refresh();
    let drag;
    row.addEventListener("pointerdown",e=>{
      if(e.pointerType==="mouse" && !e.button) drag={x:e.clientX,left:row.scrollLeft};
    });
    row.addEventListener("pointermove",e=>{
      if(!drag || !e.buttons) return;
      const delta=drag.x-e.clientX;
      if(!drag.moved && Math.abs(delta)<6) return;
      drag.moved=true;
      row.setPointerCapture(e.pointerId);
      row.classList.add("dragging");
      row.scrollLeft=drag.left+delta;
    });
    function stopDrag(){drag=null;row.classList.remove("dragging");}
    row.addEventListener("pointerup",stopDrag);
    row.addEventListener("pointercancel",stopDrag);
    row.addEventListener("pointerleave",()=>{if(!drag?.moved)stopDrag();});
    if(!RM && !tier.classList.contains("tier--legendary")) setInterval(()=>{
      if(controls.hidden || document.hidden || drag || tier.matches(":hover,:focus-within") || document.querySelector("dialog[open]") || doc.classList.contains("is-locked")) return;
      const box=row.getBoundingClientRect();
      if(box.bottom>0 && box.top<window.innerHeight) advance(1);
    },5500);
  });

  /* ---------- inclinação 3D e brilho que segue o ponteiro ---------- */
  var FINE = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  if (FINE && !RM) {
    root.addEventListener("pointermove", function (e) {
      var card = e.target.closest(".card");
      if (!card || e.pointerType !== "mouse") return;
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      var max = card.closest("[data-rarity=legendary]") ? 13 : 9;
      card.classList.add("is-tilting");
      card.style.setProperty("--ry", ((x - .5) * max * 2).toFixed(2) + "deg");
      card.style.setProperty("--rx", ((.5 - y) * max * 2).toFixed(2) + "deg");
      card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
    });
    root.addEventListener("pointerout", function (e) {
      var card = e.target.closest(".card");
      if (!card || card.contains(e.relatedTarget)) return;
      card.classList.remove("is-tilting");
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  }

  /* ---------- faíscas em canvas ---------- */
  function Sparks(canvas, rgb, count) {
    var ctx = canvas.getContext("2d"), w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), parts = [], raf = 0, on = false;
    function size() {
      var r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function make(initial) {
      return {
        x: w * (.18 + Math.random() * .64), y: initial ? h * (.2 + Math.random() * .7) : h * (.78 + Math.random() * .12),
        vx: (Math.random() - .5) * .22, vy: -(.18 + Math.random() * .55),
        s: .6 + Math.random() * 1.9, life: 0, max: 140 + Math.random() * 220, ph: Math.random() * 6.28
      };
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.life++; p.x += p.vx + Math.sin((p.life + p.ph * 20) / 40) * .15; p.y += p.vy;
        var t = p.life / p.max, a = Math.sin(Math.min(1, t) * Math.PI) * (.55 + .45 * Math.sin(p.life / 7 + p.ph));
        if (t >= 1 || p.y < -10) { parts[i] = make(false); continue; }
        var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.s * 4);
        g.addColorStop(0, "rgba(" + rgb + "," + (a * .95).toFixed(3) + ")");
        g.addColorStop(1, "rgba(" + rgb + ",0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.s * 4, 0, 6.283); ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    return {
      start: function () {
        if (on || RM) return;
        on = true; size();
        if (!parts.length) for (var i = 0; i < count; i++) parts.push(make(true));
        frame();
      },
      stop: function () { on = false; cancelAnimationFrame(raf); },
      resize: size
    };
  }

  var sparkMap = new WeakMap();
  function initSparks(scope) {
    var cs = scope.querySelectorAll("canvas[data-spark]");
    Array.prototype.forEach.call(cs, function (cv) {
      var s = Sparks(cv, SPARK_RGB[cv.dataset.spark] || "255,255,255", parseInt(cv.dataset.n, 10) || 30);
      sparkMap.set(cv, s);
    });
  }
  initSparks(root);
  if ("IntersectionObserver" in window) {
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var s = sparkMap.get(en.target);
        if (!s) return;
        if (en.isIntersecting) s.start(); else s.stop();
      });
    }, { threshold: 0 });
    root.querySelectorAll("canvas[data-spark]").forEach(function (cv) { sio.observe(cv); });
    window.addEventListener("resize", function () {
      root.querySelectorAll("canvas[data-spark]").forEach(function (cv) { var s = sparkMap.get(cv); if (s) s.resize(); });
    });
  }

  /* ---------- carrossel de fotos ---------- */
  function Carousel(el, photos, title) {
    var track = el.querySelector(".car-track"), barsBox = el.querySelector(".car-bars");
    var capB = el.querySelector(".car-cap b"), capS = el.querySelector(".car-cap span");
    var DUR = 5.2, idx = 0, slides, bars, started = false, many = photos.length > 1;
    track.innerHTML = photos.map(function (p, i) {
      return '<div class="car-slide"><div class="ph"><b>Foto ' + (i + 1) + "</b><span>Coloque o arquivo em " + esc(p.src) + '</span></div><img src="' + (window.PORTFOLIO_BASE || "") + esc(p.src) + '" alt="' + esc(p.caption || title) + '" loading="eager" draggable="false"></div>';
    }).join("");
    Array.prototype.forEach.call(track.querySelectorAll("img"), function (img) {
      img.addEventListener("load", function () { img.classList.add("is-loaded"); });
      img.addEventListener("error", function () { img.remove(); });
      if (img.complete && img.naturalWidth) img.classList.add("is-loaded");
    });
    slides = track.querySelectorAll(".car-slide");
    barsBox.innerHTML = photos.map(function (p, i) { return '<button type="button" aria-label="Foto ' + (i + 1) + '"><span class="b"><i></i></span></button>'; }).join("");
    bars = barsBox.querySelectorAll("button");
    el.style.setProperty("--dur", DUR + "s");
    if (!many) { barsBox.style.display = "none"; el.querySelector(".car-nav").style.display = "none"; }

    function go(n) {
      idx = (n + photos.length) % photos.length;
      track.style.transform = "translateX(" + (-idx * 100) + "%)";
      Array.prototype.forEach.call(slides, function (s, i) { s.classList.toggle("is-active", i === idx); });
      Array.prototype.forEach.call(bars, function (b, i) {
        b.classList.remove("is-active", "is-done");
        if (i < idx) b.classList.add("is-done");
      });
      var cur = bars[idx];
      void cur.offsetWidth;
      if (started && !RM) cur.classList.add("is-active"); else cur.classList.add("is-done");
      capB.textContent = photos[idx].caption || title;
      capS.textContent = (idx + 1) + " / " + photos.length;
    }
    barsBox.addEventListener("animationend", function (e) { if (e.target.closest("button").classList.contains("is-active")) go(idx + 1); });
    barsBox.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) go(Array.prototype.indexOf.call(bars, b)); });
    el.querySelector("[data-prev]").addEventListener("click", function () { go(idx - 1); });
    el.querySelector("[data-next]").addEventListener("click", function () { go(idx + 1); });
    el.addEventListener("pointerenter", function () { el.classList.add("is-paused"); });
    el.addEventListener("pointerleave", function () { el.classList.remove("is-paused"); });
    el.addEventListener("focusin", function () { el.classList.add("is-paused"); });
    el.addEventListener("focusout", function () { el.classList.remove("is-paused"); });

    var sx = null;
    el.addEventListener("pointerdown", function (e) { if (!e.target.closest("button")) sx = e.clientX; });
    el.addEventListener("pointerup", function (e) {
      if (sx == null) return;
      var dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 50) go(idx + (dx < 0 ? 1 : -1));
    });

    go(0);
    return {
      play: function () { started = true; go(idx); },
      next: function () { go(idx + 1); },
      prev: function () { go(idx - 1); }
    };
  }

  /* ---------- modal ---------- */
  var current = null, carousel = null, modalSpark = null, opener = null, busy = false;

  function projBlock(c) {
    var all = (window.PORTFOLIO_DATA || {}).projects || [];
    var list = (c.projects || []).map(function (id) { return all.filter(function (p) { return p.id === id; })[0]; }).filter(Boolean);
    if (!list.length) return "";
    return '<div class="stg cm-projects" style="--s:5"><h4>Projetos entregues neste curso</h4>' + list.map(function (p) {
      return '<button type="button" class="cm-proj" data-project="' + esc(p.id) + '"><span><b>' + esc(p.title) + "</b><small>" + esc((p.tags || []).slice(0, 3).join(" · ")) + "</small></span><i>" +
        (p.kind === "playground" ? "Executar" : "Abrir") + " " + icons.ARROW_UR + "</i></button>";
    }).join("") + "</div>";
  }

  function modalHTML(c) {
    var label = (RAR[c.rarity] || {}).label || c.rarity, done = c.status === "done";
    var spark = c.rarity === "legendary" || c.rarity === "epic";
    return '<div class="modal-stage"><div class="modal-fx" aria-hidden="true"><i class="halo"></i><i class="rays"></i>' + (spark ? '<canvas data-n="60"></canvas>' : "") + "</div>" +
      '<div class="modal-panel">' +
      '<button class="modal-close" type="button" aria-label="Fechar">' + X_ICON + "</button>" +
      '<div class="car" tabindex="0" role="group" aria-roledescription="carrossel" aria-label="Fotos de ' + esc(c.title) + '">' +
      '<div class="car-bars"></div><div class="car-track"></div>' +
      '<div class="pane-tabs" role="tablist"><button type="button" role="tab" data-pane="photos" aria-selected="true">Fotos</button><button type="button" role="tab" data-pane="card" aria-selected="false">Carta 3D</button></div>' +
      '<div class="c3d-stage" aria-hidden="true"></div>' +
      '<div class="car-cap"><b></b><span></span></div>' +
      '<div class="car-nav"><button type="button" data-prev aria-label="Foto anterior">' + PREV + '</button><button type="button" data-next aria-label="Próxima foto">' + icons.ARROW + "</button></div></div>" +
      '<div class="modal-info">' +
      '<div class="stg r-badge" style="--s:0"><i></i>' + esc(label) + " · " + esc(c.kind) + "</div>" +
      '<h2 class="stg" id="cm-title" style="--s:1">' + esc(c.title) + "</h2>" +
      '<p class="stg modal-school" style="--s:2">' + esc(c.school) + "</p>" +
      '<dl class="stg meta" style="--s:3">'+facts(c)+'</dl>' +
      (c.learned.length ? '<div class="stg" style="--s:4"><h4>O que aprendi</h4><ul class="learned">' + c.learned.map(function (l, k) { return '<li style="--k:' + k + '">' + esc(l) + "</li>"; }).join("") + "</ul></div>" : "") +
      '<p class="stg modal-sum" style="--s:5">' + esc(c.summary) + "</p>" + projBlock(c) +
      '<div class="stg modal-foot" style="--s:6">' +
      (c.link ? '<a class="btn" href="' + esc(/^https?:/i.test(c.link) ? c.link : (window.PORTFOLIO_BASE || "") + c.link) + '" target="_blank" rel="noopener">Ver credencial ' + icons.ARROW_UR + "</a>" : "") +
      (c.example ? "<span>Conteúdo de exemplo. Edite em src/app/data/certificates.js</span>" : "<span>Esc para fechar</span>") +
      "</div></div></div></div>";
  }

  /* ---------- carta 3D: arraste para girar, clique duplo ou botão para virar ---------- */
  function backHTML(c) {
    return '<span class="card-frame"><span class="card-face card-back"><span class="back-pat"></span><span class="emblem">' + emblem(c, c.id + "-b") + '</span>' +
      '<span class="back-t">Coleção 2026</span><span class="back-s">Breno J. Oliveira</span></span></span>';
  }
  function Card3D(stage, c) {
    var tmp = document.createElement("div");
    tmp.innerHTML = cardHTML(c, 0);
    var front = tmp.querySelector(".card-frame").outerHTML.replace(/id="ring-/g, 'id="ring3-').replace(/href="#ring-/g, 'href="#ring3-');
    var edges = ""; for (var i = 1; i <= 7; i++) edges += '<i class="c3d-edge" style="transform:translateZ(' + (-i * 1.2) + 'px)"></i>';
    stage.innerHTML = '<div class="c3d-wrap" data-rarity="' + c.rarity + '"><div class="c3d" style="--mx:50%;--my:50%"><div class="c3d-face c3d-front">' + front + '<i class="c3d-glare"></i></div>' + edges +
      '<div class="c3d-face c3d-back">' + backHTML(c) + "</div></div></div>" +
      '<div class="c3d-hint"><span>Arraste para girar</span><button type="button" class="act" data-flip>Virar a carta</button></div>';
    var el = stage.querySelector(".c3d"), rx = 0, ry = -18, vx = 0, vy = 0, target = 0, drag = null, raf = 0, last = 0, alive = true;
    function frame(t) {
      if (!alive) return;
      if (!drag) {
        ry += vy; rx += vx; vy *= .93; vx *= .93;
        if (Math.abs(vy) < .15 && Math.abs(vx) < .15) { ry += (target - ry) * .07; rx += (0 - rx) * .07; }
      }
      var sway = drag ? 0 : Math.sin(t / 1300) * 2.2;
      el.style.transform = "rotateX(" + (rx + sway).toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
      var a = ((ry % 360) + 360) % 360;
      el.style.setProperty("--mx", (50 + Math.sin(ry * Math.PI / 180) * 45).toFixed(1) + "%");
      el.style.setProperty("--my", (50 - rx * 1.2).toFixed(1) + "%");
      raf = requestAnimationFrame(frame);
    }
    stage.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      drag = { x: e.clientX, y: e.clientY }; vx = vy = 0; stage.setPointerCapture(e.pointerId); stage.classList.add("is-grab");
    });
    stage.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY;
      ry += dx * .6; rx = Math.max(-40, Math.min(40, rx - dy * .4)); vy = dx * .6; vx = -dy * .2;
    });
    function end() { if (!drag) return; drag = null; stage.classList.remove("is-grab"); target = Math.round((ry + vy * 12) / 180) * 180; vy = 0; vx = 0; }
    stage.addEventListener("pointerup", end); stage.addEventListener("pointercancel", end);
    stage.addEventListener("dblclick", function () { target = Math.round(ry / 180) * 180 + 180; });
    stage.addEventListener("click", function (e) { if (e.target.closest("[data-flip]")) target = Math.round(ry / 180) * 180 + 180; });
    raf = requestAnimationFrame(frame);
    return { stop: function () { alive = false; cancelAnimationFrame(raf); } };
  }
  var card3d = null;
  function setPane(which) {
    var car = modal.querySelector(".car"); if (!car) return;
    var on = which === "card";
    car.classList.toggle("is-3d", on);
    modal.querySelectorAll("[data-pane]").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.pane === which); });
    var stage = car.querySelector(".c3d-stage");
    stage.setAttribute("aria-hidden", !on);
    if (on && !card3d) { card3d = Card3D(stage, current); if (window.PortfolioTrack) window.PortfolioTrack("carta-3d-" + current.id, "Carta 3D"); }
    car.classList.toggle("is-paused", on);
  }

  function open(id, fromEl) {
    if (busy) return;
    var c = DATA.filter(function (x) { return x.id === id; })[0];
    if (!c) return;
    busy = true; current = c; card3d = null;
    if (window.PortfolioTrack) window.PortfolioTrack("certificado-" + c.id, "Certificado aberto");
    opener = fromEl || root.querySelector('.card[data-id="' + id + '"]');
    modal.dataset.rarity = c.rarity;
    modal.classList.remove("is-closing", "is-open");
    modal.innerHTML = modalHTML(c);
    modal.showModal();
    doc.classList.add("is-locked");

    var panel = modal.querySelector(".modal-panel");
    var car = modal.querySelector(".car");
    if (c.photos?.length) carousel = Carousel(car, c.photos, c.title);
    else {
      carousel = null;
      car.querySelector('[data-pane="photos"]')?.remove();
      car.querySelector(".car-nav")?.remove();
      car.setAttribute("aria-label", c.title);
      setPane("card");
    }

    var cv = modal.querySelector(".modal-fx canvas");
    if (cv) { modalSpark = Sparks(cv, SPARK_RGB[c.rarity] || "255,255,255", parseInt(cv.dataset.n, 10)); }

    // FLIP: a carta cresce até virar o painel
    var from = opener ? opener.getBoundingClientRect() : null;
    var to = panel.getBoundingClientRect();
    if (from && !RM) {
      panel.style.transition = "none";
      panel.style.transform = "translate(" + (from.left - to.left) + "px," + (from.top - to.top) + "px) scale(" + (from.width / to.width) + "," + (from.height / to.height) + ")";
      panel.style.opacity = "0";
      void panel.offsetWidth;
      opener.style.visibility = "hidden";
    }
    requestAnimationFrame(function () {
      modal.classList.add("is-open");
      panel.style.transition = "";
      panel.style.transform = "";
      panel.style.opacity = "";
      setTimeout(function () {
        if (carousel) carousel.play();
        if (modalSpark) modalSpark.start();
        busy = false;
      }, RM ? 0 : 750);
      modal.querySelector(".modal-close").focus({ preventScroll: true });
    });
  }

  function close() {
    if (busy || !modal.open) return;
    busy = true;
    var panel = modal.querySelector(".modal-panel");
    modal.classList.remove("is-open");
    modal.classList.add("is-closing");
    if (modalSpark) modalSpark.stop();
    var to = opener ? opener.getBoundingClientRect() : null;
    if (to && !RM) {
      var from = panel.getBoundingClientRect();
      panel.style.transform = "translate(" + (to.left - from.left) + "px," + (to.top - from.top) + "px) scale(" + (to.width / from.width) + "," + (to.height / from.height) + ")";
      panel.style.opacity = "0";
    } else {
      panel.style.opacity = "0";
    }
    setTimeout(function () {
      modal.close();
      modal.classList.remove("is-closing");
      modal.innerHTML = "";
      doc.classList.remove("is-locked");
      if (opener) { opener.style.visibility = ""; opener.focus({ preventScroll: true }); }
      if (card3d) card3d.stop();
      carousel = null; modalSpark = null; card3d = null; busy = false;
    }, RM ? 0 : 620);
  }

  root.addEventListener("click", function (e) {
    var openBtn = e.target.closest("[data-open]");
    if (openBtn) {
      var card = root.querySelector('.card[data-id="' + openBtn.dataset.open + '"]');
      return open(openBtn.dataset.open, card);
    }
    var card2 = e.target.closest(".card");
    if (card2) open(card2.dataset.id, card2);
  });

  modal.addEventListener("click", function (e) {
    var tab = e.target.closest("[data-pane]");
    if (tab) return setPane(tab.dataset.pane);
    var pj = e.target.closest("[data-project]");
    if (pj) {
      const project = window.PORTFOLIO_DATA?.projects?.find(p => p.id === pj.dataset.project);
      if (!project) return;
      if (project.playground && window.PortfolioPlayground) return window.PortfolioPlayground.open(project.id, pj);
      window.location.href = (window.PORTFOLIO_PROJ || "projetos") + "/" + encodeURIComponent(project.id) + "/";
      return;
    }
    if (e.target.closest(".modal-close")) return close();
    if (e.target.classList.contains("modal-stage") || e.target.classList.contains("modal-fx")) close();
  });
  // leva o visitante até a carta e abre (usado pelo botão "Do curso" nos projetos)
  window.PortfolioCerts = {
    open: function (id) { open(id); },
    reveal: function (id) {
      var card = root.querySelector('.card[data-id="' + id + '"]');
      if (!card) return;
      card.scrollIntoView({ block: "center", behavior: "smooth" });
      setTimeout(function () { open(id, card); }, RM ? 0 : 900);
    }
  };
  modal.addEventListener("cancel", function (e) { e.preventDefault(); close(); });
  modal.addEventListener("keydown", function (e) {
    if (!carousel) return;
    if (e.key === "ArrowRight") carousel.next();
    if (e.key === "ArrowLeft") carousel.prev();
  });

})();
