/* Projetos · metadados extras e projetos pequenos que rodam no navegador.
 *
 * Campos novos (além dos de index.js):
 *   kind       "hosted"     projeto grande hospedado no mesmo domínio (hostPath)
 *              "playground" projeto simples: abre editor com botão Executar
 *              "repo"       só repositório no GitHub
 *   featured   true = aparece nos destaques. Os demais só aparecem na busca / "todos".
 *   year       ano, usado na ordenação
 *   hostPath   pasta onde o projeto será hospedado, ex.: "nexly/"
 *   live       true quando a demo estiver no ar (liga o botão "Abrir demo")
 *   fromCert   id da carta de certificado em que o projeto foi entregue
 *   example    true = conteúdo de exemplo (aparece marcado). Apague quando trocar pelo real.
 *   badges     selos de confiança: "team" (em equipe), "dev" (em desenvolvimento), "live" (operando no mercado),
 *              "academic", "personal", "course"
 *   playground { lang: "html" | "js" | "python", files: [{ name, lang, code }] }
 */
(function () {
  "use strict";
  var D = window.PORTFOLIO_DATA;
  if (!D) return;

  var meta = {
"coding-agent-harness": {
  "year": 2026,
  "kind": "repo",
  "featured": false,
  "badges": [
    "personal"
  ]
},
"senai-bank": {
  "year": 2026,
  "kind": "repo",
  "featured": false,
  "badges": [
    "academic"
  ]
},
"plano-testes-software": {
  "year": 2026,
  "kind": "repo",
  "featured": false,
  "badges": [
    "noai",
    "course"
  ]
},
"sistemx": {
  "year": 2026,
  "kind": "repo",
  "featured": false,
  "badges": [
    "academic",
    "team"
  ]
},
"studentid": {
  "year": 2026,
  "kind": "repo",
  "featured": false,
  "badges": [
    "noai",
    "course"
  ]
},
"saeb": {
  "year": 2026,
  "kind": "repo",
  "featured": false,
  "badges": [
    "noai",
    "academic"
  ]
},
  "nexly": {
    "publicUrl": "https://nexly-web.vercel.app/",
    "year": 2026,
    "kind": "hosted",
    "featured": true,
    "badges": [
      "team",
      "academic"
    ],
    "hostPath": "",
    "live": false,
    "start": "2026-08",
    "end": "2026-12"
  },
  "arqon": {
    "year": 2026,
    "kind": "repo",
    "featured": false,
    "badges": [
      "academic"
    ],
    "hostPath": "",
    "live": false,
    "start": "2026-03",
    "end": "2026-06",
    "previewDemo": true
  },
  "zenith": {
    "year": 2026,
    "kind": "repo",
    "featured": true,
    "badges": [
      "personal",
      "dev"
    ],
    "hostPath": "",
    "live": false,
    "start": "2026-03",
    "end": ""
  },
  "nexusauth": {
    "year": 2026,
    "kind": "repo",
    "featured": true,
    "badges": [
      "personal"
    ],
    "hostPath": "",
    "live": false,
    "start": "2026-06",
    "end": "2026-07"
  },
  "estudos-python": {
    "year": 2026,
    "kind": "repo",
    "featured": false,
    "badges": [
      "noai",
      "personal"
    ],
    "hostPath": "",
    "live": false
  },
  "cosmos": {
    "year": 2026,
    "kind": "repo",
    "featured": false,
    "badges": [
      "personal"
    ],
    "hostPath": "",
    "live": false
  },
  "keeper": {
    "year": 2026,
    "featured": true,
    "kind": "repo",
    "badges": [
      "noai",      "academic"
    ],
    "start": "2026-09",
    "end": "2026-10"
  },
  "apice": {
    "year": 2026,
    "featured": false,
    "kind": "repo",
    "badges": [
      "personal"
    ],
    "start": "2026-07",
    "end": "2026-12"
  },
  "bank24horas": {
    "year": 2026,
    "featured": false,
    "kind": "repo",
    "badges": [
      "academic"
    ],
    "start": "2026-04",
    "end": "2026-06"
  },
  "capital": {
    "year": 2026,
    "featured": false,
    "kind": "repo",
    "badges": [
      "noai",      "personal"
    ]
  },
  "isobara": {
    "year": 2026,
    "featured": true,
    "kind": "repo",
    "badges": [
      "noai",
      "personal",
      "course"
    ],
    "start": "2026-12",
    "end": "2026-12",
    "fromCert": "codedex-python"
  },
  "purple-talent": {
    "year": 2026,
    "featured": true,
    "kind": "repo",
    "badges": [
      "academic"
    ],
    "start": "2026-10",
    "end": "2026-11"
  },
  "nexustech": {
    "year": 2026,
    "featured": false,
    "kind": "repo",
    "badges": [
      "noai",      "academic"
    ],
    "start": "2026-11",
    "end": "2026-12"
  },
  "arduino": {
    "year": 2025,
    "featured": false,
    "kind": "repo",
    "badges": [
      "noai",      "academic"
    ]
  },
  "orbitek": {
    "year": 2025,
    "featured": false,
    "kind": "repo",
    "badges": [
      "academic"
    ]
  },
  "max-titanium": {
    "year": 2025,
    "featured": false,
    "kind": "repo",
    "badges": [
      "noai",      "course"
    ]
  },
  "senai-pcd": {
    "year": 2025,
    "featured": false,
    "kind": "repo",
    "badges": [
      "noai",      "academic"
    ]
  },
  "sapiens": {
    "year": 2026,
    "featured": false,
    "kind": "repo",
    "badges": [
      "course"
    ]
  },
  "itau": {
    "year": 2025,
    "featured": false,
    "kind": "repo",
    "badges": [
      "noai",      "academic"
    ]
  },
  "estudos-java": {
    "year": 2026,
    "featured": false,
    "kind": "repo",
    "badges": [
      "noai",
      "course"
    ]
  },
  "estudos-logica": {
    "year": 2025,
    "featured": false,
    "kind": "repo",
    "badges": [
      "noai",
      "course"
    ]
  },
  "estudos-nodejs": {
    "year": 2026,
    "featured": false,
    "kind": "repo",
    "badges": [
      "noai",
      "course"
    ]
  },
  "estudos-php": {
    "year": 2025,
    "featured": false,
    "kind": "repo",
    "badges": [
      "noai",
      "course"
    ]
  },
  "html-css": {
    "year": 2025,
    "featured": false,
    "kind": "repo",
    "badges": [
      "noai",      "course"
    ]
  },
  "python-fizzbuzz": {
    "fromCert": "codedex-python",
    "year": 2026,
    "featured": false,
    "kind": "playground",
    "badges": [
      "noai",
      "course"
    ],
    "playground": {
      "lang": "python",
      "files": [
        {
          "name": "main.py",
          "lang": "python",
          "code": "for numero in range(1, 101):\r\n    if numero % 15 == 0:\r\n        print(\"FizzBuzz\")\r\n    elif numero % 3 == 0:\r\n        print(\"Fizz\")\r\n    elif numero % 5 == 0:\r\n        print(\"Buzz\")\r\n    else:\r\n        print(numero)"
        }
      ]
    }
  },
  "estudos-javascript": {
    "year": 2026,
    "featured": false,
    "kind": "playground",
    "badges": [
      "noai",
      "course"
    ],
    "playground": {
      "lang": "html",
      "files": [
        {
          "name": "index.html",
          "lang": "html",
          "code": "<h2>Minha Lista</h2>\r\n\r\n    <ul id=\"lista\"></ul>\r\n    \r\n    <button onclick=\"adicionarItem()\">Adicionar Item</button>\r\n\r\n    <script>\r\n        function adicionarItem() {\r\n            const lista = document.getElementById('lista');\r\n            const novoItem = document.createElement('li');\r\n            novoItem.textContent = 'Novo Item';\r\n            lista.appendChild(novoItem);\r\n        }\r\n    </script>"
        }
      ]
    }
  }
};
  D.projects.forEach(function (p) {
    Object.assign(p, meta[p.id] || { kind: "repo" });
  });
})();
