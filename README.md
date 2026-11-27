# Portfólio — Davi Modro

Site estático, de uma página, para apresentar projetos de software e o estudo em dados e machine learning. Não há build, backend nem dependências de pacote.

O conteúdo editável fica em [`js/site.config.js`](js/site.config.js). O visual fica em [`css/styles.css`](css/styles.css) e a montagem da página em [`js/main.js`](js/main.js).

## Como editar

Abra `js/site.config.js`.

- Nome, curso, semestre, instituição e cidade: objeto `profile`.
- Título e subtítulo da abertura: objeto `hero`.
- Texto da seção Sobre: `about.paragraphs`. Se mudar curso ou semestre, atualize esses parágrafos também. As notas ao lado (formação, instituição, período, método) saem de `profile`.
- Links: objeto `links`. Deixe `""` no que ainda não tiver endereço.
- Projetos: array `projects`. Copie um objeto existente, troque o `slug` e preencha os campos. `demoUrl` vazio esconde o botão de demonstração. `codeUrl` vazio deixa o botão de código desativado.
- Habilidades: array `skills`. Use `"projeto"` para o que já entrou em algum trabalho e `"estudo"` para o que ainda está em aprendizado.
- Depois de publicar, preencha `siteUrl` com o endereço público para o link canônico.

Capas são arquivos em `assets/`. Troque o caminho `cover` e o texto `coverAlt`.

## O que já está preenchido

| Campo | Origem |
| --- | --- |
| Nome, GitHub, LinkedIn, UNASP, 4º semestre, Conchal | Perfil público e o repositório [simple-rpg](https://github.com/DaviMdr/simple-rpg) |
| Reino de Solmerya | README e código do jogo: C#, .NET, Windows Forms, JSON. Código aponta para o repositório. Sem demonstração, porque é um aplicativo desktop |
| Capa do RPG | Ilustração nova, na paleta de `PixelSprites.cs`. Não havia screenshot no projeto |
| Análise de Dados Bancários | Textos pedidos para o portfólio. Tecnologias: Python e Pandas. O repositório não estava nesta pasta nem nos repositórios públicos, então o link de código ficou vazio |
| Habilidades | Só o que aparece em projetos públicos ou no que você descreveu como estudo |
| E-mail e currículo | Vazios de propósito |

## Como executar localmente

Na pasta do projeto:

```text
python -m http.server 5500
```

Abra `http://localhost:5500`.

Também dá para abrir o `index.html` direto no navegador. Os caminhos são relativos e não dependem de um servidor.

## Como publicar

O site é um conjunto de arquivos estáticos. Qualquer hospedagem de arquivos serve.

### GitHub Pages

1. Envie esta pasta para um repositório no GitHub.
2. Em **Settings → Pages**, escolha **Deploy from a branch**.
3. Selecione a branch principal e a pasta **/ (root)**.
4. O endereço fica em `https://<usuário>.github.io/<repositório>/`.
5. Cole esse endereço em `siteUrl`, no `js/site.config.js`, e envie de novo.

Os caminhos do site são relativos, então funcionam tanto na raiz do domínio quanto em um subcaminho do GitHub Pages.

### Netlify ou Cloudflare Pages

Arraste a pasta do projeto no painel, ou conecte o repositório. O diretório de publicação é a raiz. Não há comando de build.
