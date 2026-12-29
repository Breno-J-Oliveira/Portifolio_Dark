# Portfólio · Breno J. Oliveira

<p align="center">
  <strong>Desenvolvedor de Software · Back-end & Full Stack</strong><br>
  Aplicações web do banco de dados à interface.
</p>

<p align="center">
  <a href="https://breno-oliveira.vercel.app"><img src="https://img.shields.io/badge/PORTF%C3%93LIO-breno--oliveira.vercel.app-38518E?style=for-the-badge&logo=vercel&logoColor=white" alt="Abrir portfólio"></a>
  <a href="https://www.linkedin.com/in/brenojoliveira/"><img src="https://img.shields.io/badge/LINKEDIN-CONNECT-3A1E67?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
  <a href="mailto:breno.emailsenai@gmail.com"><img src="https://img.shields.io/badge/EMAIL-CONTATO-E65A98?style=for-the-badge&logo=gmail&logoColor=white" alt="Enviar e-mail"></a>
  <a href="https://github.com/Breno-J-Oliveira"><img src="https://img.shields.io/badge/GITHUB-PERFIL-13002A?style=for-the-badge&logo=github&logoColor=white" alt="Perfil no GitHub"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/STATUS-ABERTO%20A%20OPORTUNIDADES-E65A98?style=flat-square" alt="Aberto a oportunidades">
  <img src="https://img.shields.io/badge/LOCALIZA%C3%87%C3%83O-SANTO%20ANDR%C3%89%2C%20SP-38518E?style=flat-square" alt="Santo André, São Paulo, Brasil">
  <img src="https://img.shields.io/badge/IDIOMAS-PT--BR%20%7C%20EN-3A1E67?style=flat-square" alt="Português e inglês">
</p>

---

## Sobre este projeto

Este repositório reúne o código do meu portfólio profissional. A proposta é apresentar minha trajetória, formação, tecnologias e projetos de um jeito que ajude recrutadores e equipes de tecnologia a entenderem rapidamente como penso e o que construí.

O site é feito com **HTML, CSS e JavaScript**, sem framework de interface. Um gerador em **Node.js**, também sem dependências externas, monta as páginas estáticas a partir dos dados e modelos do projeto. O conteúdo é publicado em português e inglês.

**Acesse o site:** [breno-oliveira.vercel.app](https://breno-oliveira.vercel.app)  
**Currículo:** disponível para baixar na seção de contato do portfólio, em PDF e DOCX.

## O que você encontra

| Seção | O que apresenta |
|---|---|
| **Sobre** | Minha formação, interesses e direção profissional |
| **Trajetória** | Experiência e formação em ordem cronológica |
| **Projetos** | Estudos de caso, contexto, contribuição, tecnologias e links |
| **Certificados** | Cursos e formação organizados em cartas por categoria |
| **Recomendações** | Depoimentos de pessoas com quem estudei ou trabalhei |
| **Ferramentas** | Linguagens, frameworks, dados, segurança, testes, infraestrutura e IA |
| **Atividade** | Dados públicos do GitHub e resumo de uso do WakaTime |
| **Contato** | E-mail, LinkedIn e opções de currículo |

## Decisões de design

### Uma base escura com cor usada de propósito

O fundo escuro e a tipografia clara formam uma base consistente para a leitura. Roxo, azul e rosa aparecem como acentos para hierarquia e interação; projetos com identidade própria podem usar uma cor específica no card. Assim, a página continua coesa enquanto cada trabalho ganha um sinal visual reconhecível.

### Cards que explicam o trabalho

Os cards de projeto foram pensados para dar contexto antes do clique: nome, resumo, imagem e situação do projeto. Ao abrir um estudo de caso, a pessoa encontra a contribuição, decisões técnicas, tecnologias e caminhos para explorar o repositório ou a demonstração quando disponível. A organização facilita comparar projetos sem transformar a página em uma lista de logos.

### Certificados com uma linguagem visual consistente

Os certificados mantêm o formato de cartas e carrosséis escolhido para o portfólio. A raridade funciona como recurso de organização visual, enquanto as informações e imagens ajudam a mostrar o conteúdo de cada formação. O formato permite acrescentar novos cursos mantendo a mesma identidade.

### Movimento com função

As animações acompanham o conteúdo: a abertura apresenta a página, elementos entram conforme aparecem na tela e alguns indicadores ganham movimento durante a navegação. Elas ajudam a guiar o olhar e dão ritmo sem substituir a informação. O site também considera a preferência do sistema por movimento reduzido.

### Feito para telas diferentes

A navegação, os cards, os filtros e as áreas de contato se reorganizam para telas menores. No celular, os conteúdos priorizam leitura em uma coluna, alvos de toque confortáveis e controles que não ampliam a página horizontalmente.

## Projetos em destaque

Os trabalhos abaixo representam diferentes frentes da minha experiência. Os detalhes, imagens e links atualizados ficam nos respectivos estudos de caso do site.

| Projeto | Foco |
|---|---|
| **Nexly** | Gestão para pequenos negócios: agenda, estoque e vendas em uma experiência integrada |
| **Purple Talent** | Plataforma acadêmica de recrutamento e desafios de cibersegurança |
| **Zenith** | Workspace pessoal de produtividade, em desenvolvimento |
| **NexusAuth** | Serviço pessoal de autenticação e autorização |

[Explorar projetos no portfólio](https://breno-oliveira.vercel.app/#projetos)

## Tecnologias deste portfólio

- **Interface:** HTML, CSS e JavaScript
- **Geração de páginas:** Node.js e templates HTML
- **Dados:** arquivos JavaScript organizados por domínio, projetos, certificados, recomendações e traduções
- **Publicação:** GitHub Actions e GitHub Pages; o repositório também alimenta a versão publicada na Vercel
- **Atualização de atividade:** GitHub Actions coleta os dados públicos do GitHub diariamente e registra o arquivo gerado no repositório

## Executar localmente

É necessário ter Node.js instalado. Na raiz do projeto:

```bash
# Gera a versão estática em dist/
node tools/build.mjs

# Gera dist/ e inicia a prévia local em http://127.0.0.1:8765
node tools/build.mjs --serve

# Verifica dados e referências do portfólio
node tools/check.mjs
```

A pasta `dist/` contém as páginas prontas para hospedagem. O gerador cria as versões em português e inglês, páginas individuais de projetos, metadados para buscadores e arquivos de conteúdo estruturado.

## Organização do projeto

```text
src/
├── app/
│   ├── data/       # perfil, projetos, certificados, recomendações e traduções
│   ├── styles/     # estilos e tokens globais
│   └── templates/  # modelos usados na geração
├── pages/          # estilos e comportamento por página
├── shared/         # recursos compartilhados, incluindo movimento e idioma
└── widgets/        # componentes reutilizados

tools/              # geração, verificação e atualização de dados
.github/workflows/  # publicação e atualização diária
assets/             # imagens, ícones e documentos
```

## Contato

Estou aberto a oportunidades em desenvolvimento de software, com interesse em Back-end e Full Stack. Moro em **Santo André, São Paulo, Brasil**.

<p align="center">
  <a href="https://breno-oliveira.vercel.app">PORTFÓLIO</a>
  &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/brenojoliveira/">LINKEDIN</a>
  &nbsp;·&nbsp;
  <a href="mailto:breno.emailsenai@gmail.com">E-MAIL</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Breno-J-Oliveira">GITHUB</a>
</p>

<p align="center"><sub>Obrigado por conhecer meu trabalho.</sub></p>
