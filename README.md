<div align="center">

<img src="assets/social-preview.png" alt="Prévia do Portfólio Dark, com a apresentação e a foto de Breno J. Oliveira" width="850">

# Portfólio Dark

**Breno J. Oliveira · Desenvolvedor Full Stack**

Projetos acadêmicos e pessoais, tecnologias, trajetória e currículo em um site estático.

[**Site ao vivo**](https://breno-j-oliveira.github.io/Portifolio_Dark/) · [Projetos](#projetos-em-destaque) · [Arquitetura](#arquitetura) · [Executar localmente](#executar-localmente) · [Contato](#contato)

</div>

---

## O que é o Portfólio Dark?

Portfólio profissional de Breno J. Oliveira, estudante de Desenvolvimento de Sistemas no SENAI, em Santo André. Apresenta o trabalho em aplicações web e a experiência em equipes, com foco em oportunidades Full Stack júnior e de estágio.

O conteúdo tem origem no [Portfólio Galáxia](https://github.com/Breno-J-Oliveira/Portfolio-Galaxia).

## O que ele entrega?

| Área | O que você encontra |
| --- | --- |
| Início | Apresentação, projetos selecionados, tecnologias e experiência |
| Projetos | Seis trabalhos com descrições, tecnologias, código e galerias. A busca aceita mais de um termo e funciona sem acentos |
| Sobre | Trajetória, formação, idiomas e tecnologias organizadas por área |
| Currículo | Versão HTML com folha de estilo de impressão e opção de salvar como PDF pelo navegador |
| Contato | E-mail direto, botão de cópia e perfis profissionais |

## Projetos em destaque

| Projeto | O que foi construído | Tecnologias |
| --- | --- | --- |
| [Nexly](https://github.com/Breno-J-Oliveira/Nexly) | TCC em equipe com agenda, estoque e ponto de venda para pequenos negócios | Next.js, NestJS, PostgreSQL |
| [ARQON](https://github.com/Breno-J-Oliveira/PROJETO-ARQUON) | Plataforma acadêmica de locação com catálogo e administração | PHP, MySQL, JavaScript |
| [NexusAuth](https://github.com/Breno-J-Oliveira/NexusAuth) | Serviço pessoal de autenticação e gestão de sessões | NestJS, TypeScript, Redis |
| [Zenith](https://github.com/Breno-J-Oliveira/Zenith) | Projeto pessoal de organização e estudo de aplicações multiplataforma | Next.js, NestJS, Tauri, Expo |

As imagens do Nexly usam dados de demonstração.

## Arquitetura

```text
src/app/data/index.js
         ↓
scripts/rebuild.py + scripts/rebuild_details.py
         ↓
Páginas HTML + sitemap.xml
         ↓
CSS compartilhado + JavaScript para busca, cópia e impressão
```

O gerador em Python monta o cabeçalho e o rodapé a partir de um único modelo. As páginas são entregues como HTML. A navegação, a lista de projetos e as galerias continuam disponíveis com JavaScript desativado. O site utiliza links de e-mail e dispensa banco de dados e servidor de aplicação.

## Executar localmente

Pré-requisito: Python 3.10 ou superior.

```sh
git clone https://github.com/Breno-J-Oliveira/Portifolio_Dark.git
cd Portifolio_Dark
python -B scripts/preview.py
```

Abra [localhost:8766](http://127.0.0.1:8766/).

Para atualizar as páginas depois de editar os dados ou os modelos:

```sh
python -B scripts/rebuild.py
```

O GitHub Pages publica os arquivos gerados da raiz da branch `main`. [Abra o portfólio publicado](https://breno-j-oliveira.github.io/Portifolio_Dark/).

## Contato

[LinkedIn](https://www.linkedin.com/in/brenojoliveira/) · [GitHub](https://github.com/Breno-J-Oliveira) · [E-mail](mailto:breno.emailsenai@gmail.com)
