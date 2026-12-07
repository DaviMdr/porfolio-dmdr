import type { NewsItem } from "./types";

/**
 * Novidades do portfólio.
 * publishedAt é a data local AAAA-MM-DD. O destaque dura highlightDays
 * (14 por padrão) e vale para qualquer visitante, sem depender de quem já viu.
 * Durante o destaque a bolha usa a cor especial. Depois disso ela continua
 * no conjunto de pensamentos, com a cor normal da categoria.
 * Ajuste publishedAt para a data real da novidade.
 */
export const news: NewsItem[] = [
  {
    id: "solmerya-v1",
    title: "Reino de Solmerya chegou à V1",
    description:
      "A vila de Thornwood está jogável: mapa, movimentação, NPCs, interface e sistemas de progressão.",
    category: "jogos",
    publishedAt: "2026-11-20",
    highlightDays: 14,
    label: "Solmerya",
    phrase: "A vila de Thornwood já roda.",
    color: "#f0d060",
    target: "projetos",
    filter: "jogos",
    en: {
      title: "Kingdom of Solmerya reached V1",
      description: "The village of Thornwood is playable: map, movement, NPCs, interface and progression systems.",
      phrase: "Thornwood village is up and running.",
    },
  },
];
