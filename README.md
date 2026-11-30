# Portfólio — Davi Modro

Experiência em uma página: apresentação à esquerda, personagem 3D à direita e pensamentos clicáveis como navegação. React, TypeScript, Vite e Three.js. Sem backend.

## Como executar

```text
npm install
npm run dev
```

Abra o endereço que o Vite mostrar, em geral `http://localhost:5173`.

Para gerar a versão de publicação:

```text
npm run build
npm run preview
```

A pasta `dist` é o site estático.

## Como publicar

GitHub Pages, Netlify ou Cloudflare Pages servem a pasta `dist`. O `base` do Vite está em `./`, então os caminhos funcionam em um subdiretório como `https://usuario.github.io/portfolio_mdrd/`.

No GitHub Pages, use a branch de publicação apontando para `dist`, ou uma action que rode `npm run build`. Não publique a raiz do repositório: o `index.html` de desenvolvimento aponta para o código-fonte.

## Onde editar

- `src/data/profile.ts` — nome, textos, GitHub, LinkedIn, e-mail e currículo.
- `src/data/thoughts.ts` — bolhas de pensamento, frase, cor, categoria e posição.
- `src/data/projects.ts` — projetos. A categoria liga o card ao pensamento.
- `src/data/skills.ts` — habilidades. `projeto` ou `estudo`.
- `src/data/news.ts` — novidades. `publishedAt` é `AAAA-MM-DD`. O destaque dura `highlightDays` (14) para qualquer visitante.

E-mail e currículo continuam vazios de propósito. O link de código da análise bancária também. Python e Pandas estão no card porque foram indicados para esse projeto; o repositório local não estava disponível para conferir.

## Personagem 3D

Enquanto `public/models/character.glb` não existir, a cena usa um personagem provisório feito em Three.js: pose pensativa, respiração, piscada e reação ao mouse e aos pensamentos.

Para trocar pelo modelo próprio, coloque o arquivo em `public/models/character.glb`. A cena encaixa o modelo automaticamente. Se o arquivo falhar ou o WebGL não abrir, o restante do site continua usável.

## Novidades

Uma novidade publicada há menos de 14 dias ganha bolha com cor especial, animação de entrada e um cartão ao clique. O personagem faz uma animação curta de descoberta. Depois do prazo, a bolha permanece como pensamento normal e o texto continua na seção Contato.
