/* i18n: português (padrão) e inglês.
 * - no gerador: aplica os dados em inglês e traduz o HTML estático
 * - no navegador (páginas em inglês): aplica os dados em inglês antes de renderizar e traduz o que o JavaScript desenhar
 */
(function (root) {
  "use strict";
  var I = root.PORTFOLIO_I18N || {};
  var htmlLang = root.document && root.document.documentElement ? root.document.documentElement.lang || "pt" : "pt";
  var CODE = String(root.PORTFOLIO_LANG || htmlLang).slice(0, 2) === "en" ? "en" : "pt";

  function assign(t, o) { for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) t[k] = o[k]; return t; }

  /* ---------- dados ---------- */
  function applyData(code, W) {
    var P = I[code];
    if (!P || !P.data) return;
    var L = P.data, D = W.PORTFOLIO_DATA;
    if (D) {
      assign(D.owner, L.owner);
      assign(D.skillCategories, L.skillCategories);
      (L.stats || []).forEach(function (s, i) { if (D.stats[i]) assign(D.stats[i], s); });
      Object.keys(L.skills || {}).forEach(function (k) { D.skills[k] = L.skills[k]; });
      (L.timeline || []).forEach(function (t, i) { if (D.timeline[i]) assign(D.timeline[i], t); });
      (L.education || []).forEach(function (e, i) { if (D.education[i]) assign(D.education[i], e); });
      if (L.polyglot && D.polyglot) {
        D.polyglot.title = L.polyglot.title; D.polyglot.subtitle = L.polyglot.subtitle;
        L.polyglot.languages.forEach(function (l, i) { assign(D.polyglot.languages[i], l); });
      }
      D.projects.forEach(function (p) {
        var o = (L.projects || {})[p.id];
        if (o) assign(p, o);
        if (L.projectTags) p.tags = p.tags.map(function (t) { return L.projectTags[t] || t; });
      });
    }
    (W.PORTFOLIO_RECS || []).forEach(function (r) { if (L.recommendations?.[r.name]) assign(r, L.recommendations[r.name]); });
    if (W.PORTFOLIO_RARITIES && L.rarities) Object.keys(L.rarities).forEach(function (k) { assign(W.PORTFOLIO_RARITIES[k], L.rarities[k]); });
    (W.PORTFOLIO_CERTIFICATES || []).forEach(function (c) {
      var o = (L.certs || {})[c.id];
      if (!o) return;
      var caps = o.photoCaptions; o = assign({}, o); delete o.photoCaptions;
      assign(c, o);
      if (caps) c.photos.forEach(function (ph, i) { if (caps[i]) ph.caption = caps[i]; });
    });
  }

  /* ---------- texto ---------- */
  function dict() { return (I[CODE] && I[CODE].ui) || null; }
  function translateText(s, code) {
    var P = I[code || CODE];
    if (!P) return s;
    var key = String(s).replace(/\s+/g, " ").trim();
    if (!key) return s;
    var hit = P.ui[key];
    if (hit == null) {
      var rules = P.rules || [];
      for (var i = 0; i < rules.length; i++) {
        var m = key.match(rules[i][0]);
        if (m) { hit = typeof rules[i][1] === "function" ? rules[i][1](m, function (x) { return translateText(x, code); }) : key.replace(rules[i][0], rules[i][1]); break; }
      }
    }
    if (hit == null) return s;
    var lead = String(s).match(/^\s*/)[0], trail = String(s).match(/\s*$/)[0];
    return lead + hit + trail;
  }

  /* ---------- HTML estático (gerador) ---------- */
  function decode(t) { return t.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&"); }
  function encode(t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function translateHtml(html, code) {
    var keep = [];
    html = html.replace(/<(script|style|pre|code|textarea)\b[\s\S]*?<\/\1>/gi, function (m) { keep.push(m); return "\u0000" + (keep.length - 1) + "\u0000"; });
    html = html.replace(/>([^<>]+)</g, function (m, t) {
      var raw = decode(t), out = translateText(raw, code);
      return out === raw ? m : ">" + encode(out) + "<";
    });
    html = html.replace(/\s(aria-label|title|placeholder|alt)="([^"]*)"/g, function (m, a, v) {
      var raw = decode(v), out = translateText(raw, code);
      return out === raw ? m : " " + a + '="' + encode(out).replace(/"/g, "&quot;") + '"';
    });
    html = html.replace(/data-words='(\[[^']*\])'/g, function (m, json) {
      try { return "data-words='" + JSON.stringify(JSON.parse(json).map(function (w) { return translateText(w, code); })) + "'"; } catch (e) { return m; }
    });
    return html.replace(/\u0000(\d+)\u0000/g, function (m, i) { return keep[+i]; });
  }

  /* ---------- DOM vivo (navegador) ---------- */
  var SKIP = "script,style,pre,code,textarea,.ed,[data-no-i18n],#typed,.about-lead";
  var ATTRS = ["aria-label", "title", "placeholder", "alt"];
  function textNode(n) {
    var p = n.parentElement;
    if (!p || p.closest(SKIP)) return;
    var out = translateText(n.nodeValue);
    if (out !== n.nodeValue) n.nodeValue = out;
  }
  function tree(el) {
    if (el.nodeType === 3) return textNode(el);
    if (el.nodeType !== 1 || el.closest(SKIP)) return;
    var w = root.document.createTreeWalker(el, 4, null), n;
    while ((n = w.nextNode())) textNode(n);
    var list = el.querySelectorAll ? el.querySelectorAll("[aria-label],[title],[placeholder],[alt]") : [];
    for (var i = 0; i <= list.length; i++) {
      var e = i === 0 ? el : list[i - 1];
      if (!e.getAttribute || (i === 0 && !e.hasAttribute("aria-label") && !e.hasAttribute("title") && !e.hasAttribute("placeholder") && !e.hasAttribute("alt"))) continue;
      ATTRS.forEach(function (a) { var v = e.getAttribute(a); if (v) { var o = translateText(v); if (o !== v) e.setAttribute(a, o); } });
    }
  }
  function watch() {
    var body = root.document.body;
    tree(body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "childList") m.addedNodes.forEach(tree);
        else if (m.type === "characterData") textNode(m.target);
        else if (m.type === "attributes") tree(m.target);
      });
    }).observe(body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  root.PortfolioI18n = { code: CODE, applyData: applyData, translateText: translateText, translateHtml: translateHtml, t: function (s) { return CODE === "pt" ? s : translateText(s); } };

  if (root.document && root.document.body !== undefined && CODE === "en") {
    applyData("en", root);
    if (root.document.body) watch(); else root.document.addEventListener("DOMContentLoaded", watch);
  }
})(typeof window !== "undefined" ? window : this);
