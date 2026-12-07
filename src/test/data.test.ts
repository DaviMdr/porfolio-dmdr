import { describe, expect, it } from "vitest";
import { news } from "../data/news";
import { projects } from "../data/projects";
import { categoryLabels, thoughts } from "../data/thoughts";
import { localize } from "../i18n";
import { BUBBLES } from "../scene/sceneMap";

describe("dados do site", () => {
  it("todo projeto tem o que aprendi e a versão em inglês", () => {
    for (const project of projects) {
      expect(project.learned, project.slug).not.toBe("");
      expect(project.en?.description, project.slug).toBeTruthy();
      expect(project.en?.learned, project.slug).toBeTruthy();
    }
  });

  it("links de código apontam para o GitHub do Davi", () => {
    for (const project of projects.filter((item) => item.codeUrl)) {
      expect(project.codeUrl, project.slug).toMatch(/^https:\/\/github\.com\/DaviMdr\/[\w.-]+$/);
    }
  });

  it("slugs são únicos", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("cada pensamento tem bolha na ilustração e projetos para mostrar", () => {
    for (const thought of thoughts) {
      expect(BUBBLES[thought.id], thought.id).toBeDefined();
      expect(projects.some((project) => project.categories.includes(thought.filter)), thought.id).toBe(true);
    }
  });

  it("categorias têm rótulo nos dois idiomas", () => {
    expect(Object.keys(categoryLabels.en).sort()).toEqual(Object.keys(categoryLabels.pt).sort());
  });

  it("localize usa o inglês só quando pedido", () => {
    const [item] = news;
    expect(localize(item, "pt").title).toBe(item.title);
    expect(localize(item, "en").title).toBe(item.en?.title);
  });
});
