/* Estatísticas sem cookies (GoatCounter). Só funciona se analytics.goatcounter estiver preenchido em site.js.
 * Eventos: PortfolioTrack("nome", "título"). Também mede cliques em [data-track] e seções vistas. */
(function () {
  "use strict";
  var queue = [], seen = {};
  function flush() {
    if (!window.goatcounter || !window.goatcounter.count) return false;
    while (queue.length) window.goatcounter.count(queue.shift());
    return true;
  }
  window.PortfolioTrack = function (name, title) {
    queue.push({ path: "evento/" + name, title: title || name, event: true });
    if (!flush()) { var n = 0, t = setInterval(function () { if (flush() || ++n > 20) clearInterval(t); }, 500); }
  };
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-track]");
    if (el) return window.PortfolioTrack(el.dataset.track, el.textContent.trim().slice(0, 60));
    var a = e.target.closest("a[href]");
    if (!a) return;
    var h = a.getAttribute("href");
    if (/github\.com|linkedin\.com|instagram\.com/.test(h)) window.PortfolioTrack("rede-" + (h.match(/(github|linkedin|instagram)/) || [])[1], h);
    else if (a.hasAttribute("data-cv")) window.PortfolioTrack("curriculo-clique", "Currículo");
    else if (/^mailto:/.test(h)) window.PortfolioTrack("email-clique", "E-mail");
    else if (/\/projetos\/|\/projects\//.test(h) || /^projetos\//.test(h)) window.PortfolioTrack("projeto-" + h.replace(/.*projet[a-z]+\//, "").replace(/\/.*/, ""), "Projeto aberto");
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting && !seen[en.target.id]) { seen[en.target.id] = 1; window.PortfolioTrack("secao-" + en.target.id, "Seção vista: " + en.target.id); io.unobserve(en.target); } });
    }, { threshold: .45 });
    document.querySelectorAll("main section[id]").forEach(function (s) { io.observe(s); });
  }
})();
