/* Playground: abre o código do projeto, o visitante edita e executa no navegador.
 * HTML/CSS/JS rodam em um iframe isolado (sandbox). Python usa Pyodide, carregado só quando preciso. */
(function () {
  "use strict";

  var dlg = document.getElementById("play-modal");
  if (!dlg) return;
  var doc = document.documentElement;
  var esc = (window.PortfolioIcons || {}).esc || String;
  var PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";

  var state = null; // { project, files:[{name,lang,code,orig}], active, iframe, token }
  var pyPromise = null;

  /* ---------- realce de sintaxe leve ---------- */
  var RULES = {
    js: [["c", /\/\/.*|\/\*[\s\S]*?\*\//y], ["s", /`(?:\\[\s\S]|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/y],
      ["k", /\b(?:const|let|var|function|return|if|else|for|while|of|in|new|class|async|await|try|catch|throw|true|false|null|undefined|this|break|continue|switch|case|default|import|from|export)\b/y],
      ["n", /\b\d+(?:\.\d+)?\b/y], ["f", /[A-Za-z_$][\w$]*(?=\()/y]],
    python: [["c", /#.*/y], ["s", /[fF]?"""[\s\S]*?"""|[fF]?"(?:\\.|[^"\\\n])*"|[fF]?'(?:\\.|[^'\\\n])*'/y],
      ["k", /\b(?:def|return|if|elif|else|for|while|in|import|from|as|class|try|except|finally|raise|with|True|False|None|and|or|not|break|continue|pass|lambda|print|input|range|int|float|str|len|sum)\b/y],
      ["n", /\b\d+(?:\.\d+)?\b/y], ["f", /[A-Za-z_]\w*(?=\()/y]],
    css: [["c", /\/\*[\s\S]*?\*\//y], ["s", /"[^"]*"|'[^']*'/y], ["n", /#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|em|rem|%|vh|vw|s|ms)?\b/y],
      ["k", /[a-z-]+(?=\s*:)/y], ["f", /[.#]?[A-Za-z][\w-]*(?=[^{}]*\{)/y]],
    html: [["c", /<!--[\s\S]*?-->/y], ["t", /<\/?[A-Za-z][\w-]*/y], ["s", /"[^"]*"|'[^']*'/y], ["k", /[A-Za-z-]+(?==)/y], ["t", /\/?>/y]]
  };
  function highlight(code, lang) {
    var rules = RULES[lang] || [], out = "", i = 0, n = code.length;
    while (i < n) {
      var hit = null;
      for (var r = 0; r < rules.length; r++) {
        var re = rules[r][1]; re.lastIndex = i;
        var m = re.exec(code);
        if (m && m.index === i && m[0].length) { hit = [rules[r][0], m[0]]; break; }
      }
      if (hit) { out += '<span class="tk-' + hit[0] + '">' + esc(hit[1]) + "</span>"; i += hit[1].length; }
      else { out += esc(code[i]); i++; }
    }
    return out + "\n";
  }

  /* ---------- montagem da interface ---------- */
  function build(p) {
    var files = p.playground.files;
    var isConsole = p.playground.lang !== "html";
    dlg.dataset.mode = isConsole ? "console" : "web";
    dlg.innerHTML =
      '<div class="pg"><header class="pg-bar">' +
      '<div class="pg-title"><span class="pg-lang">' + esc(p.playground.lang === "python" ? "Python" : p.playground.lang === "js" ? "JavaScript" : "HTML · CSS · JS") + "</span><h2 id=\"pg-title\">" + esc(p.title) + "</h2></div>" +
      '<div class="pg-actions"><button class="pg-btn pg-run" type="button" data-act="run"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>Executar<kbd>Ctrl ↵</kbd></button>' +
      '<button class="pg-btn" type="button" data-act="reset">Restaurar</button><button class="pg-btn" type="button" data-act="copy">Copiar</button>' +
      '<button class="pg-btn pg-x" type="button" data-act="close" aria-label="Fechar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div></header>' +
      '<div class="pg-body"><section class="pg-code" aria-label="Código">' +
      '<div class="pg-tabs" role="tablist">' + files.map(function (f, i) { return '<button type="button" role="tab" data-tab="' + i + '" aria-selected="' + (i === 0) + '">' + esc(f.name) + "</button>"; }).join("") + "</div>" +
      '<div class="ed"><div class="ed-gutter" aria-hidden="true"></div><div class="ed-wrap"><pre class="ed-hl" aria-hidden="true"></pre><textarea class="ed-ta" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Editor de código"></textarea></div></div></section>' +
      '<section class="pg-out" aria-label="Resultado">' +
      (isConsole ? "" : '<div class="pg-preview"><div class="pg-chrome"><i></i><i></i><i></i><span>pré-visualização</span></div><iframe title="Resultado" sandbox="allow-scripts allow-modals"></iframe></div>') +
      '<div class="pg-console"><div class="pg-chrome"><i></i><i></i><i></i><span>' + (isConsole ? "terminal" : "console") + '</span><button type="button" data-act="clear">limpar</button></div><div class="pg-log" role="log" aria-live="polite"></div></div>' +
      '</section></div>' +
      '<footer class="pg-foot"><span>' + (p.example ? "Projeto de exemplo · " : "") + 'O código roda só no seu navegador, em área isolada.</span>' +
      (p.github ? '<a href="' + esc(p.github) + '" target="_blank" rel="noopener">Ver no GitHub ↗</a>' : "") + "</footer></div>";
  }

  var ta, hl, gutter, logEl;
  function setFile(i) {
    state.active = i;
    var f = state.files[i];
    ta.value = f.code;
    sync();
    dlg.querySelectorAll("[data-tab]").forEach(function (b, k) { b.setAttribute("aria-selected", k === i); });
  }
  function sync() {
    var f = state.files[state.active];
    f.code = ta.value;
    hl.innerHTML = highlight(ta.value, f.lang);
    var lines = ta.value.split("\n").length, g = "";
    for (var i = 1; i <= lines; i++) g += i + "\n";
    gutter.textContent = g;
    syncScroll();
  }
  function syncScroll() {
    hl.style.transform = "translate(" + (-ta.scrollLeft) + "px," + (-ta.scrollTop) + "px)";
    gutter.style.transform = "translateY(" + (-ta.scrollTop) + "px)";
  }

  /* ---------- console ---------- */
  function log(kind, text) {
    var d = document.createElement("div");
    d.className = "ln ln-" + kind;
    d.textContent = text;
    logEl.appendChild(d);
    logEl.scrollTop = logEl.scrollHeight;
  }

  /* ---------- executar ---------- */
  var BRIDGE = "<script>(function(){function s(k,a){try{parent.postMessage({pg:1,k:k,t:Array.prototype.map.call(a,function(x){try{return typeof x==='object'?JSON.stringify(x):String(x)}catch(e){return String(x)}}).join(' ')},'*')}catch(e){}}" +
    "['log','info','warn','error'].forEach(function(m){var o=console[m];console[m]=function(){s(m==='warn'?'warn':m==='error'?'error':'log',arguments);o.apply(console,arguments)}});" +
    "window.addEventListener('error',function(e){s('error',[e.message])});window.addEventListener('unhandledrejection',function(e){s('error',[e.reason])});})();<\/script>";

  function webDoc() {
    var html = "", css = "", js = "";
    state.files.forEach(function (f) {
      if (f.lang === "html") html += f.code; else if (f.lang === "css") css += f.code + "\n"; else if (f.lang === "js") js += f.code + "\n";
    });
    return "<!doctype html><html><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><style>*{box-sizing:border-box}body{margin:0}" + "</style><style>" + css + "</style>" + BRIDGE +
      "</head><body>" + html + "<script>" + js.replace(/<\/script/gi, "<\\/script") + "<\/script></body></html>";
  }

  function run() {
    if (!state) return;
    var p = state.project, lang = p.playground.lang;
    logEl.textContent = "";
    if (lang === "html") {
      state.iframe.srcdoc = webDoc();
    } else if (lang === "js") {
      log("sys", "$ node script.js");
      var code = state.files.map(function (f) { return f.code; }).join("\n");
      var run = "<!doctype html><html><head>" + BRIDGE + "</head><body><script>try{" + code.replace(/<\/script/gi, "<\\/script") + "}catch(e){console.error(e.message)}<\/script></body></html>";
      var fr = document.createElement("iframe");
      fr.sandbox = "allow-scripts allow-modals"; fr.style.display = "none";
      fr.srcdoc = run;
      if (state.runner) state.runner.remove();
      state.runner = fr; dlg.appendChild(fr);
    } else {
      runPython();
    }
  }

  function loadPyodideLib() {
    if (pyPromise) return pyPromise;
    pyPromise = new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = PYODIDE;
      s.onload = function () { window.loadPyodide().then(res, rej); };
      s.onerror = function () { pyPromise = null; rej(new Error("Não foi possível carregar o Python. Verifique a conexão.")); };
      document.head.appendChild(s);
    });
    return pyPromise;
  }

  function runPython() {
    var tok = ++state.token;
    log("sys", "Carregando Python… (só na primeira vez)");
    loadPyodideLib().then(function (py) {
      if (tok !== state.token) return;
      logEl.textContent = "";
      log("sys", "$ python main.py");
      py.setStdout({ batched: function (t) { log("log", t); } });
      py.setStderr({ batched: function (t) { log("error", t); } });
      py.setStdin({ stdin: function () {
        var v = window.prompt("input()");
        if (v == null) throw new Error("Entrada cancelada");
        log("in", "> " + v);
        return v;
      } });
      return py.runPythonAsync(state.files[0].code).then(function () { log("sys", "[fim do programa]"); });
    }).catch(function (e) {
      var msg = String(e && e.message || e).split("\n").filter(Boolean).slice(-2).join("\n");
      log("error", msg);
    });
  }

  window.addEventListener("message", function (e) {
    if (!state || !e.data || e.data.pg !== 1) return;
    var from = e.source;
    var ok = (state.iframe && from === state.iframe.contentWindow) || (state.runner && from === state.runner.contentWindow);
    if (ok) log(e.data.k, e.data.t);
  });

  /* ---------- abrir e fechar ---------- */
  var opener = null;
  function open(id, from) {
    var D = window.PORTFOLIO_DATA || {};
    var p = (D.projects || []).filter(function (x) { return x.id === id; })[0];
    if (!p || !p.playground) return;
    opener = from || document.activeElement;
    build(p);
    state = {
      project: p, token: 0, active: 0, runner: null,
      files: p.playground.files.map(function (f) { return { name: f.name, lang: f.lang, code: f.code, orig: f.code }; })
    };
    ta = dlg.querySelector(".ed-ta"); hl = dlg.querySelector(".ed-hl"); gutter = dlg.querySelector(".ed-gutter"); logEl = dlg.querySelector(".pg-log");
    state.iframe = dlg.querySelector("iframe");
    ta.addEventListener("input", sync);
    ta.addEventListener("scroll", syncScroll);
    ta.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        e.preventDefault();
        var s = ta.selectionStart;
        ta.setRangeText("  ", s, ta.selectionEnd, "end"); sync();
      } else if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); run(); }
    });
    setFile(0);
    if (!dlg.open) dlg.showModal();
    doc.classList.add("is-locked");
    requestAnimationFrame(function () { dlg.classList.add("is-open"); });
    setTimeout(run, 350);
  }

  function close() {
    dlg.classList.remove("is-open");
    dlg.classList.add("is-closing");
    setTimeout(function () {
      dlg.close(); dlg.classList.remove("is-closing"); dlg.innerHTML = "";
      state = null;
      if (!document.querySelector("dialog[open]")) doc.classList.remove("is-locked");
      if (opener && opener.focus) opener.focus({ preventScroll: true });
    }, 380);
  }

  dlg.addEventListener("click", function (e) {
    var tab = e.target.closest("[data-tab]");
    if (tab) return setFile(+tab.dataset.tab);
    var b = e.target.closest("[data-act]");
    if (!b) return;
    var a = b.dataset.act;
    if (a === "run") run();
    else if (a === "close") close();
    else if (a === "clear") logEl.textContent = "";
    else if (a === "reset") { state.files.forEach(function (f) { f.code = f.orig; }); setFile(state.active); run(); }
    else if (a === "copy") {
      var t = state.files[state.active].code;
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () {
        if (window.PortfolioToast) window.PortfolioToast("Código copiado");
      }, function () { ta.select(); document.execCommand("copy"); });
    }
  });
  dlg.addEventListener("cancel", function (e) { e.preventDefault(); close(); });

  window.PortfolioPlayground = { open: open };
})();
