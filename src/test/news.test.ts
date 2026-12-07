import { describe, expect, it } from "vitest";
import type { NewsItem } from "../data/types";
import { highlightEnds, isHighlighted, isPublished, visibleNews } from "../lib/news";

const item: NewsItem = {
  id: "teste",
  title: "Teste",
  description: "Descrição",
  category: "jogos",
  publishedAt: "2026-11-20",
  highlightDays: 14,
  label: "Teste",
  phrase: "Frase",
  color: "#f0d060",
  target: "projetos",
  filter: "jogos",
};

const day = (iso: string, hour = 12) => new Date(`${iso}T${String(hour).padStart(2, "0")}:00:00`);

describe("novidades", () => {
  it("não aparece antes da data de publicação", () => {
    expect(isPublished(item, day("2026-11-19"))).toBe(false);
    expect(visibleNews([item], day("2026-11-19"))).toEqual([]);
  });

  it("fica em destaque durante highlightDays", () => {
    expect(isHighlighted(item, day("2026-11-20", 0))).toBe(true);
    expect(isHighlighted(item, day("2026-12-03", 23))).toBe(true);
  });

  it("sai do destaque no fim do prazo, mas continua publicada", () => {
    expect(highlightEnds(item).toDateString()).toBe(day("2026-12-04", 0).toDateString());
    expect(isHighlighted(item, day("2026-12-04", 0))).toBe(false);
    expect(visibleNews([item], day("2026-12-10"))).toHaveLength(1);
  });
});
