/* Formulário de contato: validação, envio (FormSubmit) e plano B por e-mail. */
(function () {
  "use strict";
  var form = document.getElementById("contact-form");
  if (!form) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var SITE = window.PORTFOLIO_SITE || {}, endpoint = SITE.form && SITE.form.endpoint;
  var OWNER = (window.PORTFOLIO_DATA || {}).owner || {};
  var send = $("#f-send"), done = $("#f-done"), fail = $("#f-fail"), msg = form.elements.message, count = $(".f-count b", form);
  var en = document.documentElement.lang.startsWith("en");
  var RULES = {
    name: function (v) { return v.trim().length < 2 ? "Digite seu nome." : ""; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Digite um e-mail válido."; },
    message: function (v) { return v.trim().length < 10 ? "Escreva pelo menos 10 caracteres." : ""; }
  };
  function check(el) {
    var rule = RULES[el.name]; if (!rule) return true;
    var err = rule(el.value), box = el.closest(".f");
    if (err && en) err = {name:"Enter your name.",email:"Enter a valid email address.",message:"Write at least 10 characters."}[el.name];
    el.setAttribute("aria-invalid", String(!!err));
    box.classList.toggle("is-bad", !!err);
    box.querySelector(".f-err").textContent = err;
    return !err;
  }
  Array.prototype.forEach.call(form.querySelectorAll(".f input,.f textarea"), function (el) {
    el.addEventListener("blur", function () { if (el.value) check(el); });
    el.addEventListener("input", function () { if (el.closest(".f").classList.contains("is-bad")) check(el); });
  });
  msg.addEventListener("input", function () { count.textContent = msg.value.length; });

  function setBusy(b) { send.classList.toggle("is-busy", b); send.disabled = b; }
  function show(ok) {
    form.classList.toggle("is-done", ok);
    done.hidden = !ok;
    Array.from(form.children).forEach(function (child) {
      if (child !== done) child.inert = ok;
    });
    if (ok) $("#f-again").focus();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    fail.hidden = true;
    var fields = [form.elements.name, form.elements.email, form.elements.message];
    var bad = fields.filter(function (f) { return !check(f); });
    if (bad.length) { bad[0].focus(); form.classList.remove("is-shake"); void form.offsetWidth; form.classList.add("is-shake"); return; }
    if (form.elements.company.value || send.disabled) return; // armadilha para robôs
    var data = {
      name: form.elements.name.value.trim(), email: form.elements.email.value.trim(),
      topic: form.elements.topic.value, message: msg.value.trim()
    };
    if (window.PortfolioTrack) window.PortfolioTrack("form-enviar", "Formulário: " + data.topic);

    setBusy(true);
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 90000);
    fetch(endpoint + OWNER.email, {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: "Portfólio · " + data.topic,
        name: data.name, email: data.email, topic: data.topic, message: data.message
      })
    }).then(function (response) {
      if (!response.ok) throw new Error("Contact request failed");
      return response.json();
    }).then(function (result) {
      if ((result.success !== true && result.success !== "true") || /activat|confirm your email/i.test(result.message || "")) {
        throw new Error("Submission not confirmed");
      }
      form.reset();
      count.textContent = "0";
      show(true);
    }).catch(function () {
      var a = $("#f-fail-mail"); a.href = "mailto:" + (OWNER.email || ""); a.textContent = OWNER.email || "meu e-mail";
      fail.hidden = false;
    }).finally(function () {
      clearTimeout(timer);
      setBusy(false);
    });
  });
  $("#f-again").addEventListener("click", function () { show(false); form.elements.name.focus(); });
})();
