"""Gera as imagens de prévia (1200x630) e os ícones. Rode depois de mudar projetos:  python tools/make-og.py
Precisa de: pip install playwright && playwright install chromium"""
import json, subprocess, pathlib, urllib.parse, http.server, threading, functools
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
data = json.loads(subprocess.check_output(["node", "-e", """
global.window={};for(const f of ['index','site','projects-extra'])require('./src/app/data/'+f+'.js');
const D=window.PORTFOLIO_DATA;console.log(JSON.stringify({o:D.owner,p:D.projects.map(p=>({id:p.id,title:p.title,desc:p.desc,tags:p.tags,kind:p.kind,year:p.year}))}))
"""], cwd=ROOT))
h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
h.log_message = lambda *a, **k: None
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 8799), h); threading.Thread(target=srv.serve_forever, daemon=True).start()
def url(**kw): return "http://127.0.0.1:8799/tools/og/og.html?" + urllib.parse.urlencode(kw)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1200, "height": 630})
    pg.goto(url(t="Breno J.\nOliveira", s=data["o"]["role"] + " em Santo André, SP", k="Portfólio 2026", c="Next.js|NestJS|TypeScript|PostgreSQL", p="1", fs=124)); pg.wait_for_timeout(500)
    pg.screenshot(path=str(ROOT / "assets/og/home.png"))
    for pr in data["p"]:
        pg.goto(url(t=pr["title"], s=pr["desc"][:96] + ("…" if len(pr["desc"]) > 96 else ""), k="Projeto · Breno J. Oliveira", c="|".join(pr["tags"][:5]), fs=118 if len(pr["title"]) < 14 else 84)); pg.wait_for_timeout(300)
        pg.screenshot(path=str(ROOT / f"assets/og/{pr['id']}.png"))
    svg = (ROOT / "favicon.svg").read_text()
    for name, size in [("icon-192", 192), ("icon-512", 512), ("apple-touch-icon", 180)]:
        pg2 = b.new_page(viewport={"width": size, "height": size})
        pg2.set_content(f"<body style='margin:0;background:#09090a'><div style='width:{size}px;height:{size}px'>{svg.replace('<svg ', '<svg width=%d height=%d ' % (size, size), 1)}</div>")
        pg2.screenshot(path=str(ROOT / f"assets/icons/{name}.png")); pg2.close()
    b.close()
print("OG e ícones gerados")
