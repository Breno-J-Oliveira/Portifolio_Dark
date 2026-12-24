/* Atividade do GitHub: gráfico de contribuições e repositórios recentes.
 * Os dados vêm de github-data.js (atualizado todo dia pelo GitHub Actions). */
(function () {
  "use strict";
  var root = document.getElementById("gh-app");
  if (!root) return;
  var G = window.PORTFOLIO_GITHUB, D = window.PORTFOLIO_DATA || {};
  var esc = (window.PortfolioIcons || {}).esc || String;
  var user = (G && G.user) || ((D.owner && D.owner.github) || "").split("/").pop();
  var profile = (D.owner && D.owner.github) || "https://github.com/" + user;

  function fmtDate(d) { try { return new Date(d.length === 10 ? d + "T12:00:00" : d).toLocaleDateString(document.documentElement.lang === "en" ? "en-US" : "pt-BR", { day: "2-digit", month: "short" }).replace(".", ""); } catch (e) { return ""; } }
  function ago(d) {
    var days = Math.round((Date.now() - new Date(d).getTime()) / 864e5);
    return days <= 0 ? "hoje" : days === 1 ? "ontem" : days < 30 ? days + " dias atrás" : days < 365 ? Math.round(days / 30) + " meses atrás" : "há mais de um ano";
  }

  // repositórios: dados do GitHub, ou os repositórios dos projetos como plano B
  var repos = G && G.repos && G.repos.length ? G.repos : (D.projects || []).filter(function (p) { return p.github; }).slice(0, 4).map(function (p) {
    return { name: p.title, url: p.github, desc: p.desc, lang: (p.tags || [])[0] || "", color: "", stars: 0, pushed: "" };
  });

  var days = G && G.days && G.days.length ? G.days : null;
  var heat = "";
  if (days) {
    var active = days.filter(function (d) { return d.count > 0; }).length;
    var first = new Date(days[0].date + "T12:00:00").getDay();
    var cells = "";
    for (var i = 0; i < first; i++) cells += '<i class="h-pad"></i>';
    var weeks = Math.ceil((days.length + first) / 7);
    days.forEach(function (d, n) {
      var lvl = d.count === 0 ? 0 : d.count < 3 ? 1 : d.count < 6 ? 2 : d.count < 10 ? 3 : 4;
      var col = Math.floor((n + first) / 7);
      cells += '<i class="h-c l' + lvl + '" style="--d:' + (col * 14 + ((n + first) % 7) * 6) + 'ms" title="' + d.count + " contribuições em " + fmtDate(d.date) + '"></i>';
    });
    heat = '<div class="gh-range"><span>' + fmtDate(days[0].date) + ' ' + days[0].date.slice(0,4) + '</span><span>' + fmtDate(days[days.length-1].date) + ' ' + days[days.length-1].date.slice(0,4) + '</span></div><div class="gh-heat" role="img" aria-label="Gráfico de contribuições no GitHub" style="--w:' + weeks + '">' + cells + "</div>" +
      '<div class="gh-legend"><span>menos</span><i class="h-c l0"></i><i class="h-c l1"></i><i class="h-c l2"></i><i class="h-c l3"></i><i class="h-c l4"></i><span>mais</span></div>';
  } else {
    heat = '<div class="gh-empty"><i></i><p>O gráfico de contribuições aparece aqui assim que o site for publicado, e se atualiza sozinho todos os dias.</p></div>';
  }

  var total = G && G.totals ? G.totals : null;
  var stats = [];
  if (total) {
    if (total.contributions != null) stats.push([total.contributions, "contribuições"]);
    if (total.repos != null) stats.push([total.repos, "repositórios públicos"]);
    if (days) stats.push([active, document.documentElement.lang.startsWith("en") ? "active days" : "dias ativos"]);
    if (total.stars != null) stats.push([total.stars, "estrelas"]);
  }

  function insights() {
    if (!days || !G.languages?.length) return "";
    const english = document.documentElement.lang.startsWith("en");
    const t = (pt,en) => english ? en : pt;
    let current = 0, best = 0, end = 0;
    days.forEach((day,i) => {
      current = day.count ? current + 1 : 0;
      if (current > best) { best = current; end = i; }
    });
    const colors = ["#77b9ff","#be9cff","#55ddbd","#ffcd75","#ef90ac","#8e98ff","#708293"];
    const sum = G.languages.reduce((n,row) => n+row[1],0);
    const parts = G.languages.slice(0,6);
    if (G.languages.length > 6) parts.push([t("Outras","Other"),G.languages.slice(6).reduce((n,row)=>n+row[1],0)]);
    const pct = new Intl.NumberFormat(english ? "en" : "pt-BR",{style:"percent",maximumFractionDigits:2});
    const chips = parts.map(([name,bytes],i) => '<li style="--ink:'+colors[i]+'">'+esc(name)+'<b>'+pct.format(bytes/sum)+'</b></li>').join("");
    const bar = parts.map(([,bytes],i) => '<i style="background:'+colors[i]+';flex:'+bytes+'"></i>').join("");
    const streak = n => n + (n===1 ? t(" dia"," day") : t(" dias"," days"));
    const metrics = [["Commits",total.commits],["Pull requests",total.prs],["Issues",total.issues]];
    const dates = best ? fmtDate(days[end-best+1].date)+" – "+fmtDate(days[end].date) : "";
    return '<div class="gh-insights"><div><h4>'+t("Linguagens dos destaques","Featured languages")+'</h4><p>'+
      t("Por volume de código em ","By code volume across ")+G.languageRepos+t(" repositórios"," repositories")+'</p><div class="gh-bar" aria-hidden="true">'+bar+'</div><ul>'+chips+'</ul></div>'+
      '<div><h4>'+t("Ritmo de contribuição","Contribution streaks")+'</h4><p>'+t("Atividade pública no período do gráfico","Public activity during the chart period")+'</p>'+
      '<div class="gh-runs"><div><span>'+t("Sequência atual","Current streak")+'</span><strong>'+streak(current)+'</strong></div><div><span>'+t("Maior sequência","Longest streak")+'</span><strong>'+streak(best)+'</strong><small>'+dates+'</small></div></div>'+
      '<div class="gh-metrics">'+metrics.map(([label,value])=>'<div><b>'+value+'</b><span>'+label+'</span></div>').join("")+'</div></div></div>';
  }

  root.innerHTML =
    '<div class="gh-head"><div><p class="tag">GitHub</p><h3>Atividade recente</h3></div>' +
    '<a class="act" href="' + esc(profile) + '" target="_blank" rel="noopener" data-track="github-perfil">@' + esc(user) + " ↗</a></div>" +
    (stats.length ? '<ul class="gh-stats">' + stats.map(function (s) { return "<li><b data-count=\"" + s[0] + "\">" + s[0] + "</b><span>" + esc(s[1]) + "</span></li>"; }).join("") + "</ul>" : "") +
    '<div class="gh-grid"><div class="gh-box">' + heat + "</div>" +
    insights() +
    '<ul class="gh-repos">' + repos.slice(0, 4).map(function (r) {
      return '<li><a href="' + esc(r.url) + '" target="_blank" rel="noopener"><b>' + esc(r.name) + "</b><p>" + esc(r.desc || "") + "</p>" +
        '<span class="gh-meta">' + (r.lang ? '<span><i style="background:' + esc(r.color || "var(--muted)") + '"></i>' + esc(r.lang) + "</span>" : "") +
        (r.stars ? "<span>★ " + r.stars + "</span>" : "") + (r.pushed ? "<span>atualizado " + ago(r.pushed) + "</span>" : "") + "</span></a></li>";
    }).join("") + "</ul></div>" +
    (G && G.generatedAt ? '<p class="gh-foot">Atualizado automaticamente em ' + fmtDate(G.generatedAt) + ".</p>" : "");
})();
