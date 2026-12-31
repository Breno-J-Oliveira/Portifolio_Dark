/* Configuração do site. Tudo que muda quando você publicar fica aqui. */
(function () {
  "use strict";
  window.PORTFOLIO_SITE = {
    // Domínio público oficial do portfólio; usado como base de canonical, sitemap e prévias.
    url: "https://breno-oliveira.vercel.app",
    siteName: "Breno J. Oliveira",
    locale: "pt-BR",
    themeColor: "#09090a",
    googleSiteVerification: "9sNaa1MbeteiHdhNRIQvT-AJ1Pz3MOxpVjgh_V7aNLQ",

    // Currículo: coloque o PDF em assets/curriculo/ e mude available para true.
    resume: {
      file: "assets/curriculo/Breno-Oliveira-CV.pdf",
      docx: "assets/curriculo/Breno-Oliveira-CV.docx",
      available: true,
      updated: "27/12/2026" // ex.: "2026-12"
    },

    // Formulário de contato (preenchido na etapa do formulário)
    form: { provider: "formsubmit", endpoint: "https://formsubmit.co/ajax/" },

    // Estatísticas sem cookies (GoatCounter): coloque só o código do seu site, ex.: "breno"
    analytics: { goatcounter: "" }
  };
})();
