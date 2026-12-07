# Portfólio — Davi Modro

Experiência em uma página: a ilustração do quarto ocupa o topo, animada, com a apresentação à esquerda e as bolhas de pensamento desenhadas como navegação. Em português e inglês. React, TypeScript e Vite. Sem backend.

Site: https://davimdr.github.io/porfolio-dmdr/

## Como executar

```text
npm install
npm run dev
```

Abra o endereço que o Vite mostrar, em geral `http://localhost:5173`.

Outros comandos:

```text
npm test          # testes automáticos (Vitest)
npm run build     # versão de publicação em dist/
npm run preview   # serve o dist/ localmente
```

## Como publicar

O workflow `.github/workflows/deploy.yml` roda os testes, gera o build e publica no GitHub Pages a cada push na `main`.

Uma vez só, no GitHub: **Settings → Pages → Source: GitHub Actions**.

O endereço `https://davimdr.github.io/porfolio-dmdr/` está em `index.html` (canonical e prévia de link) e em `src/data/profile.ts` (`siteUrl`). Com um domínio próprio, troque nos dois lugares.

## Onde editar

- `src/data/profile.ts` — nome, textos (português e inglês), GitHub, LinkedIn, e-mail, currículo e contador de visitas.
- `src/data/thoughts.ts` — pensamentos: rótulo, chamada da bolha (`cta`), frase, cor e categoria.
- `src/data/projects.ts` — projetos: descrição, objetivo, o que aprendi (`learned`), tecnologias, capa e links.
- `src/data/skills.ts` — habilidades. `projeto` ou `estudo`.
- `src/data/news.ts` — novidades. `publishedAt` é `AAAA-MM-DD`. O destaque dura `highlightDays` (14) para qualquer visitante.
- `src/i18n.tsx` — textos fixos da interface nos dois idiomas.
- `src/scene/sceneMap.ts` — onde cada bolha, olho e peça animada fica na ilustração.

### Inglês

Cada item de dados tem um bloco `en` com os textos traduzidos; o que faltar aparece em português. O botão PT/EN no topo troca o idioma, a escolha fica salva no navegador, e na primeira visita o site segue o idioma do navegador.

### Capas dos projetos

As capas são ilustrações em `public/assets/`. Para usar um print ou GIF real, salve o arquivo em `public/assets/` e troque `cover` no projeto (ex.: `"assets/solmerya.png"`), atualizando `coverAlt`.

### Currículo

Salve o PDF em `public/` (ex.: `public/curriculo.pdf`) e escreva `resume: "curriculo.pdf"` em `src/data/profile.ts`. O link aparece na seção Contato.

### Contador de visitas

O site usa o GoatCounter (sem cookies, sem banner). Crie uma conta grátis em goatcounter.com e escreva o código escolhido em `goatcounter` no `src/data/profile.ts`. Vazio, o contador fica desligado; em `localhost` ele nunca conta.

## Cena animada

A ilustração `public/scene/cena.webp` é a própria cena. Por cima dela, um SVG anima o que dá para animar sem separar camadas:

- as pupilas seguem a bolha clicada (e o mouse, quando nada está selecionado);
- o personagem pisca;
- o gato respira, os traços de "!" pulsam e os logos `</>` brilham;
- a cena acompanha o mouse alguns pixels, dando profundidade.

Por cima de cada bolha desenhada fica uma bolha em HTML no mesmo estilo (borda neon, ícone de traço, título e chamada com seta), posicionada em `src/scene/sceneMap.ts` em pixels da imagem (1672 × 941). Assim o texto e a cor vêm de `src/data/thoughts.ts` e podem mudar sem redesenhar a ilustração. Clicar numa bolha filtra os projetos; clicar de novo na mesma devolve o olhar ao repouso. Com `prefers-reduced-motion`, nada se move sozinho.

Ao trocar a ilustração, ajuste o mapa: contorno do branco dos olhos, pupilas, bolhas, gato e brilhos.

### Imagens geradas

A original fica em `art/cena-original.webp`. Dois scripts (rodam no Blender) geram o que vai para o site:

- `art/escurecer_fundo.py` — escurece o fundo para acompanhar a paleta do site, preservando pele, brancos, bolhas e logos. A intensidade é `DARKEN`.
- `art/gerar_variacoes.py` — cria `public/scene/cena-960.webp` (versão leve para telas estreitas) e `public/og.jpg` (prévia de link, 1200 × 630).

```text
"C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" -b --factory-startup -P art/escurecer_fundo.py -- art/cena-original.webp public/scene/cena.webp
"C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" -b --factory-startup -P art/gerar_variacoes.py -- public/scene/cena.webp public
```

## Novidades

Uma novidade publicada há menos de 14 dias ganha bolha com cor especial, animação de entrada e um cartão ao clique. O personagem olha para cima e pisca duas vezes. Depois do prazo, a bolha permanece como pensamento normal e o texto continua na seção Contato.

## Testes

`npm test` confere as regras das novidades, os dados (links do GitHub, traduções, bolhas com projetos) e o comportamento do site: filtros pelas bolhas, links de código e troca de idioma. O workflow de publicação roda os testes antes do build.
