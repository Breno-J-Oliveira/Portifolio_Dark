# Portfólio · Breno J. Oliveira

Site em HTML, CSS e JavaScript puros, em português e inglês. Um script de Node (sem dependências) gera as páginas com todo o conteúdo no HTML, para SEO e leitura por IA.

## Usar
    node tools/build.mjs --serve     # gera dist/ e abre em http://127.0.0.1:8765
    node tools/build.mjs             # só gera dist/ (esta pasta vai para a hospedagem)

Para pular a abertura de pacote de cartas ao testar: `?pacote=0`. Para não ser redirecionado de idioma: `?nolang`.

## Onde editar
| Arquivo | O que tem |
|---|---|
| `src/app/data/index.js` | perfil, habilidades, trajetória, projetos |
| `src/app/data/projects-extra.js` | tipo, destaque, ano, selos e playground de cada projeto |
| `src/app/data/certificates.js` | cartas, raridades, aprendizados, fotos |
| `src/app/data/recommendations.js` | recomendações do LinkedIn |
| `src/app/data/i18n-en.js` | versão em inglês (dados por id + frases da interface) |
| `src/app/data/site.js` | **endereço do site (provisório)**, currículo, formulário, estatísticas |
| `src/templates/home.html` | estrutura da página inicial |

Itens marcados com `example: true` aparecem com a etiqueta "exemplo" e ficam fora do sitemap, do `llms.txt`, do `portfolio.md` e do `resume.json`. Apague a linha quando colocar o conteúdo real.

## Checklist antes de publicar
1. `site.js`: troque `url` pelo domínio final.
2. Currículo: PDF em `assets/curriculo/Breno-J-Oliveira-Curriculo.pdf` e `resume.available: true`.
3. Formulário: FormSubmit usa `owner.email` e `form.endpoint`. Confirme a ativação na caixa de entrada do destinatário e teste no domínio publicado. Confira também o spam.
4. Estatísticas: código do GoatCounter em `analytics.goatcounter`.
5. Fotos dos certificados em `assets/certificados/<id>/01.jpg…`.
6. Confira os quatro trechos de recomendações e os links dos autores. Atualize os textos em inglês junto com os originais.
7. Rode `python tools/make-og.py` para gerar as imagens de prévia de cada projeto.
8. Execute `node tools/build.mjs` e `node tools/check.mjs`. Revise PENDENCIAS.md, as duas páginas iniciais, as demos e os links externos. Publique somente dist/. Consulte [CONTEUDO.md](CONTEUDO.md) e [HOSPEDAGEM.md](HOSPEDAGEM.md).
9. GitHub: Settings → Pages → Source: GitHub Actions. O workflow publica a cada push e todo dia às 03:00 UTC, atualizando a atividade do GitHub.
10. Cadastre o site no Google Search Console e envie `sitemap.xml`.

## Gerado em dist/
`index.html` e `en/index.html`, uma página por projeto em `/projetos/<id>/` e `/en/projects/<id>/`, `sitemap.xml`, `robots.txt`, `llms.txt`, `portfolio.md` e `portfolio.en.md` (texto simples), `resume.json` e `resume.en.json` (JSON Resume), `manifest.webmanifest`, `404.html`.

## Idiomas
Primeira visita: português fica em português, inglês vai para inglês e qualquer outro idioma vai para inglês. A escolha manual (link no rodapé e no menu) fica salva. Robôs de busca e de prévia nunca são redirecionados.

## Medições históricas anteriores à atualização (repetir antes de publicar)
Desempenho 97–99 · Acessibilidade 100 · Boas práticas 100 · SEO 100. Verificação axe-core sem violações.
