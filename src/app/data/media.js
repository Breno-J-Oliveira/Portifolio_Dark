/* Imagens fornecidas por Breno. As legendas acompanham a ordem dos arquivos. */
(function () {
  "use strict";
  var D = window.PORTFOLIO_DATA, certs = window.PORTFOLIO_CERTIFICATES || [];
  var en = String(window.PORTFOLIO_LANG || "").startsWith("en");
  var base = "assets/portfolio-media/";
  function file(name) { return base + name + ".webp"; }
  var projects = {
    apice: [["apice-landing","Página inicial","Landing page"],["apice-conteudo","Conteúdo","Content"],["apice-planejamento","Planejamento semanal","Weekly planning"]],
    arqon: [["arqon-landing","Página inicial","Landing page"],["arqon-apresentacao","Apresentação do projeto","Project presentation"],["arqon-admin","Painel administrativo","Admin dashboard"],["arqon-vault","The Vault","The Vault"]],
    bank24horas: [["bank-inicio","Tela inicial","Home screen"],["bank-carteira","Carteira","Wallet"],["bank-opcoes","Opções bancárias","Banking options"]],
    keeper: [["keeper-tela","Visão geral","Overview"],["keeper-usuario","Tela do usuário","User screen"],["keeper-terminal","Terminal da portaria","Entrance terminal"]],
    nexly: [["nexly-landing","Página inicial","Landing page"],["nexly-dashboard","Painel geral","Dashboard"],["nexly-celular","Versão móvel","Mobile version"],["nexly-apresentacao","Apresentação do TCC","Capstone presentation"],["nexly-capa","Capa","Cover"]],
    "purple-talent": [["purple-landing","Página inicial","Landing page"],["purple-apresentacao","Apresentação","Presentation"],["purple-sala","Turma na apresentação","Class presentation"]],
    zenith: [["zenith-logo","Identidade visual","Visual identity"]]
  };
  var covers = {apice:"apice-landing", arqon:"arqon-landing", bank24horas:"bank-inicio",
    keeper:"keeper-logo", nexly:"nexly-capa", "purple-talent":"purple-landing", zenith:"zenith-logo"};
  (D.projects || []).forEach(function (p) {
    if (covers[p.id]) p.cover = file(covers[p.id]);
    var extra = projects[p.id]; if (!extra) return;
    p.gallery = p.gallery || (p.cover ? [p.cover] : []);
    p.galleryLabels = p.galleryLabels || [];
    while (p.galleryLabels.length < p.gallery.length) p.galleryLabels.push(p.title + " · " + (p.galleryLabels.length + 1));
    extra.forEach(function (item) {
      var src = file(item[0]); if (p.gallery.includes(src)) return;
      p.gallery.push(src); p.galleryLabels.push(item[en ? 2 : 1]);
    });
  });
  var logos = {
    senai: "senai-logo-2", "sesi-221": "sesi-logo", "info-avancada": "all-net-logo",
    "criacao-jogos": "gamers-logo", "codedex-python": "codedex-logo-v2", "codedex-js": "codedex-logo-v2"
  };
  var art = {
    "por-dentro-da-computacao-quantica": "computacao-quantica",
    "excel-basico": "excel-basico",
    "fluencia-fundamentos-da-inteligencia-artificial": "fundamentos-ia",
    "fundamentos-da-gestao-de-projetos-aplicados-na-industria": "gestao-projetos",
    "gestao-do-tempo": "gestao-tempo", "ingles-10": "ingles-10",
    "competencia-transversal-logica-de-programacao": "logica",
    "por-dentro-da-seguranca-cibernetica": "seguranca-cibernetica"
  };
  var school = [
    ["senai-tcc","Turma após a apresentação do TCC","Class after the capstone presentation"],
    ["senai-visita-1","Visita técnica ao Parque Tecnológico","Technical visit to the Technology Park"],
    ["senai-visita-2","Visita ao Parque Tecnológico","Technology Park visit"],
    ["senai-fachada-1","Fachada do SENAI","SENAI exterior"],
    ["senai-fachada-2","Entrada do SENAI","SENAI entrance"]
  ];
  certs.forEach(function (c) {
    if (logos[c.id]) c.logo = file(logos[c.id]);
    if (art[c.id]) { c.logo = file(art[c.id]); c.artwork = true; }
    if (c.id === "senai") {
      c.photos = school.map(function (v) { return {src:file(v[0]), caption:v[en ? 2 : 1]}; });
    } else if (art[c.id]) {
      c.photos = [{src:file(art[c.id]), caption:en ? "Course artwork" : "Imagem do curso"}];
    } else if (c.rarity === "uncommon" && !c.logo) {
      c.logo = "assets/certificados/illustrations/" + (c.id === "senai" ? "senai-alinhado" : c.id) + ".svg";
      c.artwork = true;
      c.photos = [{src:c.logo, caption:en ? "Course illustration" : "Ilustração do curso"}];
    }
  });

  // A arte da capa é independente das fotos e dos detalhes do certificado.
  var brandedCovers = {senai:true, "sesi-221":true, "info-avancada":true, "codedex-python":true, "codedex-js":true};
  certs.forEach(function (c) {
    if (brandedCovers[c.id]) {
      if (!c.photos?.length && c.logo) c.photos = [{src:c.logo, caption:en ? "Original logo" : "Logo original"}];
      c.logo = "assets/certificados/illustrations/" + (c.id === "senai" ? "senai-alinhado" : c.id) + ".svg";
      c.artwork = true;
      return;
    }
    if (!c.photos?.length && c.logo) {
      c.photos = [{src:c.logo, caption:en ? "Course logo" : "Logo do curso"}];
    }
    c.logo = "assets/certificados/illustrations/" + (c.id === "senai" ? "senai-alinhado" : c.id) + ".svg";
    c.artwork = true;
  });
})();
